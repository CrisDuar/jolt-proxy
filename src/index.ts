import { Hono } from "hono";
import type { JwtVariables } from 'hono/jwt'

import { getConnInfo } from '@hono/cloudflare-workers'
import { showRoutes } from 'hono/dev'

import { cors } from "hono/cors";
import { configCORS, configIpRestriction } from "./config.ts"; 
import { ipRestriction } from "hono/ip-restriction";

import { apikey } from "./middleware/apikey.ts";
import { auth } from "./middleware/auth.ts";

import authRouter from './resources/authentication/authRouter.ts';
import usersRouter from './resources/users/usersRouter.ts';
import storageRouter from './resources/storage/storageRouter.ts';
import scoreRouter from './resources/scoreboards/scoreRouter.ts';
import trophiesRouter from './resources/trophies/trophiesRouter.ts';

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
app.route('/scores', scoreRouter);
app.route('/trophies', trophiesRouter);

showRoutes(app, {verbose: false});

export default app;
