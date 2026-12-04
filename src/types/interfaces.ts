import { JWTPayload } from "hono/utils/jwt/types"

export interface User{
    username: string
}

export interface UserLogin extends User{
    user_token: string
}

export interface UserPayload extends JWTPayload{
    name: string,
    token: string
}