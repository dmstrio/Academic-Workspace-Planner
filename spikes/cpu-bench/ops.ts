/**
 * Stage 0 CPU spike — crypto operations needed by candidate auth + Web Push designs.
 *
 * LOCAL ONLY. Runs in workerd (wrangler dev, no deploy) and in Node as a cross-check.
 * Numbers are a proxy for Cloudflare edge CPU; real staging is required to close the risk.
 *
 * NOTE: the Web Push encryption here is a CPU-cost model of RFC 8291 (aes128gcm) built on
 * WebCrypto primitives. It is NOT intended for production; M6 must use a maintained,
 * Workers-compatible library or a reviewed implementation validated against RFC 8291 vectors.
 */
import { scryptAsync } from '@noble/hashes/scrypt.js';

const enc = new TextEncoder();
const subtle = crypto.subtle;

function b64url(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function concat(...parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

async function hkdf(salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, len: number) {
  const key = await subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, len * 8));
}

/** Prepared fixtures so each op measures only per-request work. */
export interface Fixtures {
  vapidKey: CryptoKey;
  uaPublicRaw: Uint8Array;
  uaAuth: Uint8Array;
  rsaPublic: CryptoKey;
  rsaSignedInput: Uint8Array;
  rsaSig: ArrayBuffer;
  aesKey: CryptoKey;
  passkeyPublic: CryptoKey;
  passkeySignedData: Uint8Array;
  passkeySig: ArrayBuffer;
  hmacKey: CryptoKey;
}

export async function makeFixtures(): Promise<Fixtures> {
  const vapid = (await subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  const ua = (await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])) as CryptoKeyPair;
  const uaPublicRaw = new Uint8Array((await subtle.exportKey('raw', ua.publicKey)) as ArrayBuffer);
  const uaAuth = crypto.getRandomValues(new Uint8Array(16));
  const rsa = (await subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  )) as CryptoKeyPair;
  const rsaSignedInput = enc.encode('eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiIxMjMiLCJlbWFpbCI6ImFAZXhhbXBsZS5jb20ifQ');
  const rsaSig = await subtle.sign('RSASSA-PKCS1-v1_5', rsa.privateKey, rsaSignedInput);
  const aesKey = await subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const passkey = (await subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  // authenticatorData (37 bytes) || SHA-256(clientDataJSON) — the WebAuthn assertion signed payload shape.
  const passkeySignedData = concat(crypto.getRandomValues(new Uint8Array(37)), crypto.getRandomValues(new Uint8Array(32)));
  const passkeySig = await subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, passkey.privateKey, passkeySignedData);
  const hmacKey = await subtle.generateKey({ name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  return {
    vapidKey: vapid.privateKey,
    uaPublicRaw,
    uaAuth,
    rsaPublic: rsa.publicKey,
    rsaSignedInput,
    rsaSig,
    aesKey,
    passkeyPublic: passkey.publicKey,
    passkeySignedData,
    passkeySig,
    hmacKey,
  };
}

export type OpName =
  | 'session_sha256'
  | 'hmac_sha256_state'
  | 'webauthn_es256_verify'
  | 'aes_gcm_token_encrypt'
  | 'rs256_verify_idtoken'
  | 'vapid_es256_sign'
  | 'webpush_encrypt_aes128gcm'
  | 'webpush_full_send_prep'
  | 'pbkdf2_sha256_100k'
  | 'pbkdf2_sha256_210k'
  | 'scrypt_noble_N16384_r16';

export const OPS: Record<OpName, (f: Fixtures) => Promise<unknown>> = {
  /** Session lookup: hash a 32-byte random cookie token before D1 lookup. */
  async session_sha256() {
    const token = crypto.getRandomValues(new Uint8Array(32));
    return subtle.digest('SHA-256', token);
  },
  /** OAuth state / CSRF token signing. */
  async hmac_sha256_state(f) {
    return subtle.sign('HMAC', f.hmacKey, enc.encode(`state:${crypto.randomUUID()}`));
  },
  /** Passkey login: verify the authenticator's ES256 assertion signature (+ clientData hash). */
  async webauthn_es256_verify(f) {
    await subtle.digest('SHA-256', enc.encode('{"type":"webauthn.get","challenge":"abc","origin":"https://x"}'));
    return subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, f.passkeyPublic, f.passkeySig, f.passkeySignedData);
  },
  /** Encrypt an OAuth refresh token at rest. */
  async aes_gcm_token_encrypt(f) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    return subtle.encrypt({ name: 'AES-GCM', iv }, f.aesKey, enc.encode('1//0refresh-token-placeholder-'.repeat(4)));
  },
  /** Optional: verify Google ID token signature (RS256) — native WebCrypto. */
  async rs256_verify_idtoken(f) {
    return subtle.verify('RSASSA-PKCS1-v1_5', f.rsaPublic, f.rsaSig, f.rsaSignedInput);
  },
  /** VAPID JWT signature (cacheable per push-service origin for up to 24h). */
  async vapid_es256_sign(f) {
    const header = b64url(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
    const body = b64url(enc.encode(JSON.stringify({ aud: 'https://web.push.apple.com', exp: 1_900_000_000, sub: 'mailto:x@example.invalid' })));
    const sig = await subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, f.vapidKey, enc.encode(`${header}.${body}`));
    return `${header}.${body}.${b64url(sig)}`;
  },
  /** RFC 8291 payload encryption cost model: ephemeral ECDH + 2x HKDF + AES-128-GCM. */
  async webpush_encrypt_aes128gcm(f) {
    const eph = (await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])) as CryptoKeyPair;
    const ephPub = new Uint8Array((await subtle.exportKey('raw', eph.publicKey)) as ArrayBuffer);
    const uaPub = await subtle.importKey('raw', f.uaPublicRaw, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const shared = new Uint8Array(await subtle.deriveBits({ name: 'ECDH', public: uaPub }, eph.privateKey, 256));
    const ikm = await hkdf(f.uaAuth, shared, concat(enc.encode('WebPush: info\0'), f.uaPublicRaw, ephPub), 32);
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
    const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
    const key = await subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
    const payload = enc.encode(JSON.stringify({ title: "Aulia's academy", body: 'Kelas Riset Keuangan mulai 30 menit lagi', url: '/calendar' }) + '\x02');
    return subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, payload);
  },
  /** Worst case per push: fresh VAPID signature + encryption (no JWT cache). */
  async webpush_full_send_prep(f) {
    await OPS.vapid_es256_sign(f);
    return OPS.webpush_encrypt_aes128gcm(f);
  },
  /** Password hashing candidates (rejected if > budget). workerd caps PBKDF2 at 100k iterations. */
  async pbkdf2_sha256_100k() {
    return pbkdf2(100_000);
  },
  async pbkdf2_sha256_210k() {
    return pbkdf2(210_000);
  },
  /** Better Auth's default password hash parameters (pure-JS scrypt). */
  async scrypt_noble_N16384_r16() {
    return scryptAsync('correct horse battery staple', crypto.getRandomValues(new Uint8Array(16)), { N: 16384, r: 16, p: 1, dkLen: 64 });
  },
};

async function pbkdf2(iterations: number) {
  const key = await subtle.importKey('raw', enc.encode('correct horse battery staple'), 'PBKDF2', false, ['deriveBits']);
  return subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: crypto.getRandomValues(new Uint8Array(16)), iterations }, key, 256);
}

/** Defaults: how many runs per op (heavy ops fewer). */
export const RUNS: Record<OpName, number> = {
  session_sha256: 200,
  hmac_sha256_state: 200,
  webauthn_es256_verify: 100,
  aes_gcm_token_encrypt: 200,
  rs256_verify_idtoken: 100,
  vapid_es256_sign: 100,
  webpush_encrypt_aes128gcm: 50,
  webpush_full_send_prep: 50,
  pbkdf2_sha256_100k: 5,
  pbkdf2_sha256_210k: 3,
  scrypt_noble_N16384_r16: 3,
};
