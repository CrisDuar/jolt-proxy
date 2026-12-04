import { Context } from 'hono'
import { GJFetch, GJRequest } from '../../services/GJRequestBuilder';
import { HTTPException } from 'hono/http-exception';
import { UserPayload } from '../../types/interfaces';

interface StorageData {
    data: string
}

async function fetchDataStoreKey(c: Context<{ Bindings: Env }>, userPayload?: UserPayload) {

    const endpoint =  "/data-store/";
    const key = c.req.param("key");

    if (!key) throw new HTTPException(404, { message: "You must enter a key." })

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "key": key,
        ...(userPayload && {
            username: userPayload.name,
            game_token: userPayload.token,
        })
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function getGlobalDataKey(c: Context<{ Bindings: Env }>){
    return fetchDataStoreKey(c);
}

export async function getUserDataKey(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return fetchDataStoreKey(c, payload);
}

async function setDataStorage(c: Context<{ Bindings: Env }>, userPayload?: UserPayload){

    const endpoint =  "/data-store/set/";
    const key = c.req.param("key");
    const body = await c.req.json<StorageData>();

    if (!key) throw new HTTPException(404, { message: "You must enter a key." })
    if (!body.data) throw new HTTPException(404, { message: "You must a value." })

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "key": key,
        "data": body.data,
        ...(userPayload && {
            username: userPayload.name,
            game_token: userPayload.token,
        })
    }

    const response = await GJRequest(endpoint, requestData, c.env.GJ_GAME_PRIVATE_KEY);
    const responseData = await response.json();

    return c.json(responseData.response, responseData.response.success == "true" ? 200 : 404);
}

export async function setGlobalKey(c: Context<{ Bindings: Env }>){
    return setDataStorage(c);
}

export async function setUserKey(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return setDataStorage(c, payload);
}

// TODO: Data storage CRUD operations