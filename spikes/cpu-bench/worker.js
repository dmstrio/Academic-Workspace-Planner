/**
 * Local-only workerd harness for the Stage 0 CPU spike. Never deployed.
 * Run: npm run spike:cpu:worker   then GET http://127.0.0.1:8799/
 *
 * workerd freezes Date.now()/performance.now() during synchronous execution (Spectre
 * mitigation) and advances it on I/O. We therefore force a timer tick before and after
 * each batch so the clock reflects elapsed time, then subtract an empty-batch baseline.
 */
import { OPS, RUNS, makeFixtures } from './ops';
const tick = () => new Promise((r) => setTimeout(r, 0));
async function timeBatch(fn, n) {
    await tick();
    const t0 = Date.now();
    for (let i = 0; i < n; i++)
        await fn();
    await tick();
    return Date.now() - t0;
}
export default {
    async fetch(req) {
        const url = new URL(req.url);
        const only = url.searchParams.get('op');
        const f = await makeFixtures();
        // Is the clock frozen without I/O? (expected: 0 in workerd)
        const a = Date.now();
        let x = 0;
        for (let i = 0; i < 5_000_000; i++)
            x += i % 7;
        const frozenDelta = Date.now() - a;
        const baseline = await timeBatch(async () => undefined, 1);
        const results = {};
        for (const [name, fn] of Object.entries(OPS)) {
            if (only && only !== name)
                continue;
            const n = RUNS[name];
            try {
                const ms = await timeBatch(() => fn(f), n);
                results[name] = { runs: n, totalMs: ms, perOpMs: +(Math.max(0, ms - baseline) / n).toFixed(3) };
            }
            catch (e) {
                results[name] = { error: String(e.message ?? e) };
            }
        }
        return Response.json({ runtime: 'workerd (local wrangler dev)', clockFrozenWithoutIO: frozenDelta === 0, frozenDelta, baselineMs: baseline, sink: x % 2, results });
    },
};
