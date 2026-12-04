import { Hono } from "hono";
import { getConnInfo } from '@hono/cloudflare-workers'
import type { JwtVariables } from 'hono/jwt'
import { auth } from "./middleware/auth.ts";

import authRouter from './resources/authentication/authRouter.ts';
import usersRouter from './resources/users/usersRouter.ts';
import storageRouter from './resources/storage/storageRouter.ts';
import { cors } from "hono/cors";
import { configCORS, configIpRestriction } from "./config.ts"; 
import { apikey } from "./middleware/apikey.ts";
import { ipRestriction } from "hono/ip-restriction";

const app = new Hono<{ Bindings: Env, Variables: JwtVariables }>().basePath('/api');

app.get('/health', (c) => {
    return c.json({
        success: true,
        timestamp: new Date().toISOString(),
        service: 'jolt-proxy'
    }, 200)
})

app.use('*', cors(configCORS));
app.use('*', ipRestriction(getConnInfo, configIpRestriction))
app.use('*', apikey);

app.route('/auth', authRouter);

app.use('*', auth);

app.route('/users', usersRouter);
app.route('/storage', storageRouter);

export default app;
