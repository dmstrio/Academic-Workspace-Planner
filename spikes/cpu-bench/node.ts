/**
 * Node cross-check for the Stage 0 CPU spike (same V8 family; native crypto differs:
 * Node uses OpenSSL, workerd uses BoringSSL). Run: npm run spike:cpu:node
 */
import { OPS, RUNS, makeFixtures, type OpName } from './ops';

const f = await makeFixtures();
const out: Record<string, unknown> = {};
for (const [name, fn] of Object.entries(OPS) as [OpName, (typeof OPS)[OpName]][]) {
  const n = RUNS[name];
  await fn(f); // warm-up (JIT)
  const t0 = performance.now();
  for (let i = 0; i < n; i++) await fn(f);
  const ms = performance.now() - t0;
  out[name] = { runs: n, perOpMs: +(ms / n).toFixed(3) };
}
console.log(JSON.stringify({ runtime: `node ${process.version}`, results: out }, null, 2));
