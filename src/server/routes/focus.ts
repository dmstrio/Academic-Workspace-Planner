import { Hono } from 'hono';
import { eq, desc } from 'drizzle-orm';
import { focusSessions } from '../db/schema';
import { createDb } from '../db';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export const focusRoute = new Hono<{ Bindings: Env; Variables: { user: AuthUser } }>();

focusRoute.get('/focus-sessions', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const list = await db
    .select()
    .from(focusSessions)
    .where(eq(focusSessions.userId, user.id))
    .orderBy(desc(focusSessions.createdAt))
    .limit(50);
  return c.json(list);
});

focusRoute.post('/focus-sessions', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const body = await c.req.json();
  const db = createDb(c.env.DB);
  const now = Date.now();
  const durationSec = body.durationSec || 1500;
  const newSession = {
    id: `fs-${now}-${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    courseId: body.courseId || null,
    startedAtUtc: new Date(now - durationSec * 1000),
    endedAtUtc: new Date(now),
    durationSec,
    mode: body.mode || 'focus',
    completed: true,
    clientSessionId: body.clientSessionId || `cs-${now}`,
    createdAt: new Date(now),
  };
  await db.insert(focusSessions).values(newSession);
  return c.json(newSession, 201);
});

