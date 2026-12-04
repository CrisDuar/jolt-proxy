import { Context } from 'hono'
import { GJFetch, GJRequest } from '../../services/GJRequestBuilder';
import { HTTPException } from 'hono/http-exception';
import { UserPayload } from '../../types/interfaces';
import { processUserData } from './usersView';

export async function getUserInfo(c: Context<{ Bindings: Env }>){

    const endpoint =  "/users/";
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name
    }

    const response = await GJFetch(c, endpoint, requestData);

    if (response.success == "false") throw new HTTPException(404, { message: "User doesn't exists" })

    return c.json(processUserData(response));
}

export async function sessionOpen(c: Context<{ Bindings: Env }>){

    const endpoint =  "/sessions/open/";
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function sessionPing(c: Context<{ Bindings: Env }>){

    const sessionStatus = c.req.param('status');

    if (sessionStatus != 'idle' && sessionStatus != 'active') throw new HTTPException(400, { message: "Bad request: Invalid status. Expecting 'idle' or 'active'."});

    const endpoint =  "/sessions/open/";
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token,
        "status": sessionStatus
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function sessionCheck(c: Context<{ Bindings: Env }>){

    const endpoint =  "/sessions/check/";
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function sessionClose(c: Context<{ Bindings: Env }>){

    const endpoint =  "/sessions/close/";
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function getUserFriends(c: Context<{ Bindings: Env }>){

    const endpoint =  "/friends/";
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;
    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}