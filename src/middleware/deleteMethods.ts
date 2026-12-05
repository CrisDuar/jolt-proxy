// middlewares/auth.ts
import { createMiddleware } from 'hono/factory'
import { allowDeleteMethods } from '../config';

export const filterDeleteMethods = createMiddleware<{ Bindings: Env }>(async (c, next) => {

    if (!allowDeleteMethods) return c.json({ error: 'Forbidden' }, 403);
    
    return next();
})