# 

<div align="center">

# ![](./Assets/logo.svg?raw=true)<br> Jolt-Proxy
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![Game Jolt API](https://img.shields.io/badge/Game%20Jolt%20API-v1.2-brightgreen.svg)](https://gamejolt.com/game-api)

**Jolt-Proxy** is an API proxy designed to provide a layer of security to your Game Jolt API implementation. Its main purpose is to keep private information like the `game_id` or the `private_key` away from the client.


</div>

## Main Features
* **Server-side Secrets:** The game's secret keys are stored on the server.
* **Rate limiting:** Protects your endpoints against request flooding and abuse.
* **CORS Support:** For web applications.
* **JWT Auth:** Built-in authentication features using JSON Web Tokens.
* **Request simplification:** The server generates the signature required for every request.

## How does it work
**Jolt-Proxy** uses framework [Hono](https://hono.dev/) and runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/) serverless functions, offering global low latency and high reliability. It is also cost-effective, as Cloudflare's Free tier supports up to 100,000 requests per day.

## Prerequisites
- A [Game Jolt](https://gamejolt.com/) developer account with a published game (or game API credentials).
- A [Cloudflare](https://www.cloudflare.com/) account.
- Node.js installed locally.

### Environment Variables

The file `.dev.vars` is only used for development. It follows the next structure.

```text
# Gamejolt
GJ_GAME_ID=
GJ_GAME_PRIVATE_KEY=

# JWT
JWT_SECRET=

# API KEY
API_KEY=
```
For deployments, you must run the following commands.
```bash
wrangler secret put GJ_GAME_ID -env
wrangler secret put GJ_GAME_PRIVATE_KEY -env
wrangler secret put JWT_SECRET -env
wrangler secret put API_KEY -env
```

## Installation

Clone the repository.  

```bash
git clone [https://github.com/CrisDuar/jolt-proxy.git](https://github.com/CrisDuar/jolt-proxy.git)
cd jolt-proxy
```

Installing dependencies and test.

```bash
npm install
npm run dev
```

Login and deployment

```bash
npx wrangler login
npm run deploy
```

[For generating/synchronizing types based on your Worker configuration run](https://developers.cloudflare.com/workers/wrangler/commands/#types):

```bash
npm run cf-typegen
```

## Usage & Endpoints

The application currently has the following resources.  
| Module | Description | status |
|--------|-------------|--------|
| `authentication` | Contains the functionalities to log in. | **Functional** |
| `users` | Users features, such as logged user info, sessions and friends. | **Functional** | 
| `storage` | Cloud storage of key-value string pairs | **WIP** |
| `scores` | Online score tables | **Not implemented yet** |
| `trophies` | Game trophies and achievements | **Not implemented yet** |
| `time` | Time data from the Game Jolt server | **Not implemented yet** |

Here are some examples of endpoints you may use.  
| Method | Proxy Endpoint | Game Jolt Endpoint | Description |
|--------|----------------|--------------------|------------|
| GET | `/api/auth/login` | `/users/auth` | Returns an auth token. |
| GET | `/api/users/me` | `/users/` | Returns logged user info. |
| GET | `/api/storage/data/:key` | `/data-store/` | Returns a global key. |
| GET | `/api/storage/data/user/:key` | `/data-store/` | Returns a user logged key. |
| POST | `/api/storage/data` | `/data-store/set/` | Sets a global key. |
| POST | `/api/storage/data/user` | `/data-store/set/` | Sets a user logged key. |  

To adjust parameters like CORS valid origins or the amount of requests a client can make, modify [`config.ts`](./src/config.ts)

## Contributions

If you want to contribute to the project:

1. Fork the repository.
2. Create a branch for your feature (git checkout -b feature/new-feature).
3. Make your changes and commit (git commit -m 'Add support for batch requests').
4. Push to the branch (git push origin feature/new-feature).
5. Open a pull request.

## Licence
This project is licensed under the MIT License. See the LICENSE file for details.

> [!NOTE]  
> This project is not affiliated with, endorsed, or officially maintained by Game Jolt.