import { Hono } from 'hono';
import { eq, and } from 'drizzle-orm';
import { presentations } from '../db/schema';
import { createDb } from '../db';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export const presentationsRoute = new Hono<{ Bindings: Env; Variables: { user: AuthUser } }>();

presentationsRoute.get('/presentations', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const list = await db
    .select()
    .from(presentations)
    .where(eq(presentations.userId, user.id));
  return c.json(list);
});

presentationsRoute.post('/presentations', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const body = await c.req.json();
  const db = createDb(c.env.DB);
  const now = Date.now();
  const newPres = {
    id: `pres-${now}-${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    courseId: body.courseId || null,
    title: body.title,
    topic: body.topic || null,
    format: body.format || 'GROUP',
    membersJson: JSON.stringify(body.members || []),
    startAtUtc: new Date(body.startAtUtc || now),
    endAtUtc: new Date(body.endAtUtc || now + 3600000),
    location: body.location || null,
    status: body.status || 'Upcoming',
    notes: body.notes || null,
    createdAt: new Date(now),
    updatedAt: new Date(now),
  };
  await db.insert(presentations).values(newPres);
  return c.json(newPres, 201);
});

presentationsRoute.delete('/presentations/:id', async (c) => {
  const user = c.get('user');
  const id = c.req.param('id');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  await db.delete(presentations).where(and(eq(presentations.id, id), eq(presentations.userId, user.id)));
  return c.json({ success: true });
});

