// middlewares/auth.ts
import { Context } from 'hono'
import { sign } from 'hono/jwt'
import { GJFetch, GJRequest } from '../../services/GJRequestBuilder';
import { HTTPException } from 'hono/http-exception';
import { UserLogin, UserPayload } from '../../types/interfaces';
import { JWTPayload } from 'hono/utils/jwt/types';

export async function login(c: Context<{ Bindings: Env }>) {

    const endpoint = "/users/auth/"
    const body = await c.req.json<UserLogin>()
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": body.username,
        "user_token": body.user_token
    }

    const response = await GJFetch(c, endpoint, requestData);
    if (response.success == "false") throw new HTTPException(401, { message: 'Unauthorized' });

    const dateToday = new Date();
    const expirationDays = 7;
    const expiration = new Date(dateToday.getTime() + expirationDays * 24 * 60 * 60 * 1000);

    const data: UserPayload = {
        "name": body.username,
        "token": body.user_token,
        "exp": expiration.getTime(),
        "nbf": dateToday.getTime()
    };

    const token = await sign(data, c.env.JWT_SECRET);

    return c.json({ token });
}