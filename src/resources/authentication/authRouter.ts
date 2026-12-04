import { Hono } from "hono";
import * as controller from "./authController.ts"

const router = new Hono()
router.post("/login", controller.login);

export default router;