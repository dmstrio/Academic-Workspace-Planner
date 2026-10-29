import { Hono } from 'hono';
import { eq, desc } from 'drizzle-orm';
import { notifications } from '../db/schema';
import { createDb } from '../db';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export const notificationsRoute = new Hono<{ Bindings: Env; Variables: { user: AuthUser } }>();

notificationsRoute.get('/notifications', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const list = await db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, user.id))
    .orderBy(desc(notifications.createdAt))
    .limit(50);
  return c.json(list);
});

notificationsRoute.post('/notifications/mark-all-read', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  await db
    .update(notifications)
    .set({ read: true, openedAt: new Date() })
    .where(eq(notifications.userId, user.id));
  return c.json({ success: true });
});

notificationsRoute.delete('/notifications', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  await db.delete(notifications).where(eq(notifications.userId, user.id));
  return c.json({ success: true });
});

