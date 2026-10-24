import { Hono } from 'hono';
export const healthRoute = new Hono();
healthRoute.get('/health', async (c) => {
    const hasD1 = !!c.env?.DB;
    let dbStatus = 'unbound';
    if (hasD1) {
        try {
            // Light check on D1
            const res = await c.env.DB.prepare('SELECT 1 as alive').first();
            dbStatus = res?.alive === 1 ? 'connected' : 'error';
        }
        catch {
            dbStatus = 'offline_or_local';
        }
    }
    return c.json({
        status: 'ok',
        app: "Aulia's academy",
        subtitle: 'Academic life, beautifully organized.',
        version: '0.1.0',
        timestamp: new Date().toISOString(),
        environment: c.env?.APP_ENV || 'local',
        database: {
            provider: 'Cloudflare D1 Free',
            binding: hasD1,
            status: dbStatus,
        },
        limitsCompliance: {
            zeroCost: true,
            workerCpuBudget: '10ms (Free)',
            authApproach: 'Passkeys / WebCrypto Sessions',
        },
    });
});
