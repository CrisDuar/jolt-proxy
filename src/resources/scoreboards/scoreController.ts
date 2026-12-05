import { Context } from 'hono'
import { GJFetch } from '../../services/GJRequestBuilder';
import { HTTPException } from 'hono/http-exception';
import { UserPayload } from '../../types/interfaces';

interface FetchScores {
    limit?: number,
    tableId?: number,
    guest?: string,
    betterThan?: number,
    worseThan?: number
}

interface AddScores {
    score: string,
    sort: number,
    extraData?: string,
    guest?: string,
    tableId?: number
}

async function fetchScores(c: Context<{ Bindings: Env }>, userPayload?: UserPayload, guest: boolean = false) {

    const endpoint =  "/scores/";
    const body = await c.req.json<FetchScores>();

    const minLimit = 1;
    const maxLimit = 100;
    let limit = 10;

    if (body.limit){
        limit = Math.max(minLimit, Math.min(body.limit, maxLimit));
    }

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "limit": limit,
        ...(body.tableId && {
            table_id: body.tableId
        }),
        ...(body.limit && {
            limit: body.limit
        }),
        ...(body.betterThan && {
            better_than: body.betterThan
        }),
        ...(body.worseThan && {
            worse_than: body.worseThan
        }),
        ...(body.guest && guest && {
            guest: body.guest
        }),
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
        }),
        
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}


export async function getGlobalScore(c: Context<{ Bindings: Env }>){
    return fetchScores(c);
}

export async function getUserScore(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return fetchScores(c, payload);
}

export async function getGuestScore(c: Context<{ Bindings: Env }>){
    return fetchScores(c, undefined, true);
}

async function addScores(c: Context<{ Bindings: Env }>, userPayload?: UserPayload, guest: boolean = false) {

    const endpoint =  "/scores/add/";
    const body = await c.req.json<AddScores>();

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "score": body.score,
        "sort": body.sort,
        ...(body.extraData && {
            extraData: body.extraData
        }),
        ...(body.tableId && {
            table_id: body.tableId
        }),
        ...(body.guest && guest && {
            guest: body.guest
        }),
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
        }),
        
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function addUserScore(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return addScores(c, payload);
}

export async function addGuestScore(c: Context<{ Bindings: Env }>){
    return addScores(c, undefined, true);
}

export async function getTables(c: Context<{ Bindings: Env }>){

    const endpoint =  "/scores/tables/";

    const requestData = {
        "game_id": c.env.GJ_GAME_ID
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function getRank(c: Context<{ Bindings: Env }>){

    const endpoint =  "/scores/get-rank/";
    let tableId = undefined;
    const sort = c.req.param('sort');

    if (c.req.param('tableId') !== "*") tableId = c.req.param('tableId'); 

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "sort": sort,
        ...(tableId && {
            table_id: tableId,
        }),
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}