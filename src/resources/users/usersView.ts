import { Context } from "hono";
import { GJFetch } from "../../services/GJRequestBuilder";

export function processUserData(data: any){

    if (data.users === undefined) return { "success": data.success };

    return { "success": data.success, "data": data.users[0] };
}