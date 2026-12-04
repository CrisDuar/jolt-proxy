// middlewares/auth.ts
import { createMiddleware } from 'hono/factory'
import { jwt } from 'hono/jwt'

export const auth = createMiddleware<{ Bindings: Env }>(async (c, next) => {

    const jwtMiddleware = jwt({
        secret: c.env.JWT_SECRET,
        alg: 'HS256',
    })

    return jwtMiddleware(c, next)
})