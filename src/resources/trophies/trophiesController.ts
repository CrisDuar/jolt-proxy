import { Context } from 'hono'
import { GJFetch } from '../../services/GJRequestBuilder';
import { HTTPException } from 'hono/http-exception';
import { UserPayload } from '../../types/interfaces';
import { array } from 'zod';

interface GetTrophies {
    achieved?: boolean
    trophyId?: number | Array<number>
}

interface addTrophy {
    trophyId: number
}

export async function getTrophies(c: Context<{ Bindings: Env }>) {

    const endpoint =  "/trophies/";
    const body = await c.req.json();
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;

    let trophiesList = undefined;

    if (body.trophyId){
        if (body.trophyId.length > 0){

            trophiesList = body.trophyId[0]

            for (let i = 1; i < array.length; i++) {

                trophiesList += `,${body.trophyId[i]}`;
            }
        }
    }

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token,
        ...(body.achieved && {
            achieved: body.achieved
        }),
        ...(trophiesList && {
            trophy_id: trophiesList
        })
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 400);
}

export async function addTrophy(c: Context<{ Bindings: Env }>) {

    const endpoint =  "/trophies/add-achieved/";
    const body = await c.req.json<addTrophy>();
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;

    const trophyId = body.trophyId;

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token,
        "trophy_id": trophyId
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 400);
}

export async function deleteTrophy(c: Context<{ Bindings: Env }>) {

    const endpoint =  "/trophies/remove-achieved/";
    const trophyId = c.req.param('trophyId');
    const payload: UserPayload = c.get("jwtPayload") as UserPayload;

    const requestData = {
        "game_id": c.env.GJ_GAME_ID,
        "username": payload.name,
        "user_token": payload.token,
        "trophy_id": trophyId
    }

    const response = await GJFetch(c, endpoint, requestData);
    return c.json(response, response.success == "true" ? 200 : 400);
}