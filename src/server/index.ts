import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { healthRoute, type Env } from './routes/health';

const app = new Hono<{ Bindings: Env }>();

app.use('*', cors());

// Mount API routes
app.route('/api', healthRoute);

// Fallback for static assets when served inside Cloudflare Workers
app.all('*', async (c) => {
  if (c.env?.ASSETS) {
    return c.env.ASSETS.fetch(c.req.raw);
  }
  return c.text("Aulia's academy API is running. Client assets served via Vite in dev mode.", 200);
});

export default app;
