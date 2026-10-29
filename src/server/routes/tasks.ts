import { Hono } from 'hono';
import { eq, and } from 'drizzle-orm';
import { tasks } from '../db/schema';
import { createDb } from '../db';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export const tasksRoute = new Hono<{ Bindings: Env; Variables: { user: AuthUser } }>();

tasksRoute.get('/tasks', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const list = await db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, user.id));
  return c.json(list);
});

tasksRoute.post('/tasks', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const body = await c.req.json();
  const db = createDb(c.env.DB);
  const now = Date.now();
  const newTask = {
    id: `task-${now}-${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    courseId: body.courseId || null,
    title: body.title,
    description: body.description || null,
    dueAtUtc: body.dueAtUtc ? new Date(body.dueAtUtc) : null,
    timezone: body.timezone || 'Asia/Jakarta',
    priority: body.priority || 'Medium',
    status: body.status || 'To Do',
    completedAtUtc: body.status === 'Completed' ? new Date(now) : null,
    createdAt: new Date(now),
    updatedAt: new Date(now),
  };
  await db.insert(tasks).values(newTask);
  return c.json(newTask, 201);
});

tasksRoute.patch('/tasks/:id/toggle', async (c) => {
  const user = c.get('user');
  const id = c.req.param('id');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const existing = await db
    .select()
    .from(tasks)
    .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)))
    .limit(1);

  if (!existing || existing.length === 0) {
    return c.json({ error: 'Task not found' }, 404);
  }

  const currentStatus = existing[0].status;
  const nextStatus = currentStatus === 'Completed' ? 'To Do' : 'Completed';
  const now = Date.now();

  await db
    .update(tasks)
    .set({
      status: nextStatus,
      completedAtUtc: nextStatus === 'Completed' ? new Date(now) : null,
      updatedAt: new Date(now),
    })
    .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)));

  return c.json({ success: true, status: nextStatus });
});

tasksRoute.delete('/tasks/:id', async (c) => {
  const user = c.get('user');
  const id = c.req.param('id');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  await db.delete(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, user.id)));
  return c.json({ success: true });
});

