import { Hono } from "hono";
import * as controller from "./usersController.ts"

const router = new Hono()

// User Info
router.get("/me", controller.getUserInfo);

// Sessions
router.get("/session/open", controller.sessionOpen);
router.get("/session/ping/:status", controller.sessionPing);
router.get("/session/check", controller.sessionCheck);
router.get("/session/close", controller.sessionClose);

// Friends
router.get("/friends", controller.getUserFriends);


export default router;