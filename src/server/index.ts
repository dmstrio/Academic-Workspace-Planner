import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { healthRoute } from './routes/health';
import { authMiddleware, type AuthUser } from './middleware/auth';
import { coursesRoute } from './routes/courses';
import { tasksRoute } from './routes/tasks';
import { presentationsRoute } from './routes/presentations';
import { filesRoute } from './routes/files';
import { focusRoute } from './routes/focus';
import { notificationsRoute } from './routes/notifications';
import { aiRoute, type AiEnv } from './routes/ai';
import { pushRoute } from './routes/push';

const app = new Hono<{ Bindings: AiEnv; Variables: { user: AuthUser } }>();

// Security headers middleware
app.use('*', async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('X-Frame-Options', 'DENY');
  c.header('X-XSS-Protection', '1; mode=block');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
  c.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
});

app.use('*', cors());

// Health route (public)
app.route('/api', healthRoute);

// Authenticated routes
app.use('/api/*', authMiddleware);
app.route('/api', coursesRoute);
app.route('/api', tasksRoute);
app.route('/api', presentationsRoute);
app.route('/api', filesRoute);
app.route('/api', focusRoute);
app.route('/api', notificationsRoute);
app.route('/api', aiRoute);
app.route('/api', pushRoute);

// Fallback for static assets when served inside Cloudflare Workers
app.all('*', async (c) => {
  if (c.env?.ASSETS) {
    return c.env.ASSETS.fetch(c.req.raw);
  }
  return c.text("Aulia's academy API is running. Client assets served via Vite in dev mode.", 200);
});

export default app;
