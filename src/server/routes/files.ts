import { Hono } from 'hono';
import { eq, and } from 'drizzle-orm';
import { driveFiles } from '../db/schema';
import { createDb } from '../db';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export const filesRoute = new Hono<{ Bindings: Env; Variables: { user: AuthUser } }>();

filesRoute.get('/files', async (c) => {
  const user = c.get('user');
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const list = await db
    .select()
    .from(driveFiles)
    .where(eq(driveFiles.userId, user.id));
  return c.json(list);
});

filesRoute.post('/files', async (c) => {
  const user = c.get('user');
  const body = await c.req.json();
  if (
    !body.title ||
    !body.driveUrl ||
    typeof body.driveUrl !== 'string' ||
    !body.driveUrl.startsWith('https://')
  ) {
    return c.json({ error: 'INVALID_URL', message: 'URL must use secure HTTPS' }, 400);
  }
  if (!c.env?.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  const now = Date.now();
  const newFile = {
    id: `file-${now}-${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    courseId: body.courseId || null,
    presentationId: body.presentationId || null,
    providerFileId: body.providerFileId || null,
    title: body.title,
    mimeType: body.mimeType || 'application/pdf',
    driveUrl: body.driveUrl,
    fileSize: body.fileSize || null,
    source: body.source || 'LINK',
    createdAt: new Date(now),
    updatedAt: new Date(now),
  };
  await db.insert(driveFiles).values(newFile);
  return c.json(newFile, 201);
});

filesRoute.delete('/files/:id', async (c) => {
  const user = c.get('user');
  const id = c.req.param('id');
  if (!c.env.DB) {
    return c.json({ error: 'Database not bound' }, 503);
  }
  const db = createDb(c.env.DB);
  await db.delete(driveFiles).where(and(eq(driveFiles.id, id), eq(driveFiles.userId, user.id)));
  return c.json({ success: true });
});

