import { Context } from 'hono'
import { GJFetch } from '../../services/GJRequestBuilder';
import { HTTPException } from 'hono/http-exception';
import { UserPayload } from '../../types/interfaces';

interface StorageData {
    key: string
    data: string
}

interface UpdateStorageData {
    key: string
    operation: string
    value: string
}

async function fetchDataStoreKey(c: Context<{ Bindings: Env }>, userPayload?: UserPayload) {

    const endpoint =  "/data-store/";
    const key = c.req.param("key");

    if (!key) throw new HTTPException(400, { message: "You must enter a key." })

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "key": key,
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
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
    const body = await c.req.json<StorageData>();

    if (!body.key) throw new HTTPException(400, { message: "You must enter a key." });
    if (!body.data) throw new HTTPException(400, { message: "You must enter a data value." });

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "key": body.key,
        "data": body.data,
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
        })
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function setGlobalKey(c: Context<{ Bindings: Env }>){
    return setDataStorage(c);
}

export async function setUserKey(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return setDataStorage(c, payload);
}

async function updateDataStorage(c: Context<{ Bindings: Env }>, userPayload?: UserPayload){

    const endpoint =  "/data-store/update/";
    const body = await c.req.json<UpdateStorageData>();

    if (!body.key) throw new HTTPException(400, { message: "You must enter a key." });
    if (!body.value) throw new HTTPException(400, { message: "You must enter a value." });
    if (!body.operation) throw new HTTPException(400, { message: "You must enter an operation." });

    const validOperations = ["add", "substract", "multiply", "divide", "append", "prepend"];

    if (validOperations.includes(body.operation) == false) throw new HTTPException(400, { message: "Invalid operation." });

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "key": body.key,
        "value": body.value,
        "operation": body.operation,
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
        })
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function updateGlobalKey(c: Context<{ Bindings: Env }>){
    return updateDataStorage(c);
}

export async function updateUserKey(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return updateDataStorage(c, payload);
}

async function removeDataStorage(c: Context<{ Bindings: Env }>, userPayload?: UserPayload){

    const endpoint =  "/data-store/remove/";
    const key = c.req.param("key");

    if (!key) throw new HTTPException(400, { message: "You must enter a key." });

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "key": key,
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
        })
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function removeGlobalKey(c: Context<{ Bindings: Env }>){
    return removeDataStorage(c);
}

export async function removeUserKey(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return removeDataStorage(c, payload);
}

async function getStorageKeys(c: Context<{ Bindings: Env }>, userPayload?: UserPayload){

    const endpoint =  "/data-store/get-keys/";
    let pattern = c.req.param("pattern");
    if (!pattern) pattern = "*";

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "pattern": pattern,
        ...(userPayload && {
            username: userPayload.name,
            user_token: userPayload.token,
        })
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 500);
}

export async function getGlobalKeys(c: Context<{ Bindings: Env }>){
    return getStorageKeys(c);
}

export async function getUserKeys(c: Context<{ Bindings: Env }>){
    const payload = c.get("jwtPayload") as UserPayload;
    return getStorageKeys(c, payload);
}