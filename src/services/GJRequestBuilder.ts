import { Context } from 'hono';
import { createHash } from 'node:crypto';

const gjPrefix = "https://api.gamejolt.com/api/game/v1_2";

/**
 * Generates a MD5 hash.
 * @param data 
 * @returns The hashed data
 */
function md5(data: string | Buffer): string {
    return createHash('md5').update(data).digest('hex');
}

/**
 * Creates a request to a Gamejolt API endpoint.
 * @param namespace The resource to be requested
 * @param params An object with the parameters
 * @param secret Game's private key
 * @returns The Response of the request.
 */
export async function GJRequest(namespace: string, params: any, secret: string): Promise<any>{

    let baseURL: string = `${gjPrefix}${namespace}`;

    const paramsSort = Object.keys(params);

    if (paramsSort.length > 0){

        baseURL += '?'

        let addition = '';

        for (const key of paramsSort) {

            const component: string = `${addition}${key}=${(params as any)[key]}`;
            baseURL += component;

            addition = '&'
        }
    }

    const signature: string = md5(baseURL + secret);
    const URL: string = `${baseURL}&signature=${signature}`;

    console.log(URL);

    const response = await fetch(URL, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP error status: ${response.status}`);
    }

    return response;
}

export async function GJFetch(c: Context<{ Bindings: Env }>, endpoint: string, requestData: any){

    const response = await GJRequest(endpoint, requestData, c.env.GJ_GAME_PRIVATE_KEY);
    const responseData = await response.json();

    return responseData.response;
}