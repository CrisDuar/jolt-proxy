# Jolt-Proxy
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![Game Jolt API](https://img.shields.io/badge/Game%20Jolt%20API-v1.2-brightgreen.svg)](https://gamejolt.com/game-api)

**Jolt-Proxy** is an API proxy designed to provide a layer of security to your Game Jolt API implementation. Its main purpose is to keep private information like the `game_id` or the `private_key` away from the client.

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
```text
# Gamejolt
GJ_GAME_ID=
GJ_GAME_PRIVATE_KEY=

# JWT
JWT_SECRET=

# API KEY
API_KEY=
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

Deployment

```bash
npm run deploy
```

[For generating/synchronizing types based on your Worker configuration run](https://developers.cloudflare.com/workers/wrangler/commands/#types):

```bash
npm run cf-typegen
```

## Usage & Endpoints

| Method | Proxy Endpoint | Game Jolt Endpoint | Description |
| GET | /api/auth/logih | /users/auth | Returns a JWT |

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