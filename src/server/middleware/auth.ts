import { Context, Next } from 'hono';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
}

export async function authMiddleware(c: Context, next: Next) {
  // In local mode or until external auth is bound, use primary user identity
  const user: AuthUser = {
    id: 'usr-aulia-01',
    email: 'aulia@example.com',
    displayName: 'Aulia',
  };
  c.set('user', user);
  await next();
}

