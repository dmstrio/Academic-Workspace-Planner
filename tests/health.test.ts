import { describe, it, expect } from 'vitest';
import { healthRoute } from '../src/server/routes/health';

describe('Aulia\'s academy — Health Endpoint', () => {
  it('GET /health returns 200 with application branding and zero-cost metadata', async () => {
    const res = await healthRoute.request('/health');
    expect(res.status).toBe(200);

    const body = (await res.json()) as {
      status: string;
      app: string;
      limitsCompliance: {
        zeroCost: boolean;
        workerCpuBudget: string;
      };
    };
    expect(body.status).toBe('ok');
    expect(body.app).toBe("Aulia's academy");
    expect(body.limitsCompliance.zeroCost).toBe(true);
    expect(body.limitsCompliance.workerCpuBudget).toBe('10ms (Free)');
  });
});
