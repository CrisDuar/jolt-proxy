// middlewares/auth.ts
import { createMiddleware } from 'hono/factory'

export const apikey = createMiddleware<{ Bindings: Env }>(async (c, next) => {

    const clientApiKey = c.req.header('x-api-key');

    if (!clientApiKey || clientApiKey !== c.env.API_KEY) {
        return c.json({ 
            success: false, 
            message: 'Unauthorized: Invalid or missing Api Key' 
        }, 401)
    }

    return next();
})