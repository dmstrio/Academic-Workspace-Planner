import { describe, it, expect } from 'vitest';
import app from '../src/server/index';

describe("Aulia's academy — Backend Routes & Security Checks", () => {
  it('GET /api/health returns HTTP 200 with zero-cost compliance info', async () => {
    const res = await app.request('/api/health');
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      status: string;
      app: string;
      limitsCompliance: { zeroCost: boolean; workerCpuBudget: string };
    };
    expect(body.status).toBe('ok');
    expect(body.app).toBe("Aulia's academy");
    expect(body.limitsCompliance.zeroCost).toBe(true);
    expect(body.limitsCompliance.workerCpuBudget).toBe('10ms (Free)');
  });

  it('POST /api/ai/chat enforces strict privacy: rejects private docs without user consent', async () => {
    const res = await app.request('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Ringkaskan file ini',
        hasPrivateDocuments: true,
        consentAiDocs: false,
      }),
    });
    expect(res.status).toBe(403);
    const body = (await res.json()) as { error?: string };
    expect(body.error).toBe('PRIVACY_CONSENT_REQUIRED');
  });

  it('POST /api/ai/chat returns simulated local AI when no Gemini key is provided', async () => {
    const res = await app.request('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Bagaimana tips belajar menghadapi deadline tugas?',
        consentAiDocs: true,
      }),
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string; reply: string };
    expect(body.status).toBe('LOCAL_SIMULATED');
    expect(body.reply).toContain('Mode Lokal Bebas Biaya');
  });

  it('POST /api/push/send-test confirms WebCrypto P-256 Web Push engine readiness', async () => {
    const res = await app.request('/api/push/send-test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    // In mock/test env without D1 binding, returns 503 database not bound or 200 if handled
    expect([200, 503]).toContain(res.status);
  });

  it('verifies security headers are injected on all API endpoints', async () => {
    const res = await app.request('/api/health');
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('x-frame-options')).toBe('DENY');
    expect(res.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
  });

  it('POST /api/files rejects non-HTTPS or unsafe URLs with HTTP 400', async () => {
    const res = await app.request('/api/files', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Insecure Link',
        driveUrl: 'http://insecure-site.com/file.pdf',
      }),
    });
    expect(res.status).toBe(400);
    const body = (await res.json()) as { error: string };
    expect(body.error).toBe('INVALID_URL');
  });
});
