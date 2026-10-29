import { Hono } from 'hono';
import { eq, and } from 'drizzle-orm';
import { courses } from '../db/schema';
import { createDb } from '../db';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export const coursesRoute = new Hono<{ Bindings: Env; Variables: { user: AuthUser } }>();

coursesRoute.get('/courses', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const list = await db
    .select()
    .from(courses)
    .where(eq(courses.userId, user.id));
  return c.json(list);
});

coursesRoute.post('/courses', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const body = await c.req.json();
  const db = createDb(c.env.DB);
  const now = Date.now();
  const newCourse = {
    id: `c-${now}-${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    name: body.name,
    code: body.code || null,
    lecturer: body.lecturer || null,
    location: body.location || null,
    color: body.color || '#d8759b',
    createdAt: new Date(now),
    updatedAt: new Date(now),
  };
  await db.insert(courses).values(newCourse);
  return c.json(newCourse, 201);
});

coursesRoute.delete('/courses/:id', async (c) => {
  const user = c.get('user');
  const id = c.req.param('id');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  await db.delete(courses).where(and(eq(courses.id, id), eq(courses.userId, user.id)));
  return c.json({ success: true });
});

