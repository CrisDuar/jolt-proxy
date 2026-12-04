import { Hono } from "hono";
import * as controller from "./storageController.ts"

const router = new Hono()

router.get("/data/:key", controller.getGlobalDataKey)
router.get("/data/user/:key", controller.getUserDataKey)

router.post("/set/:key", controller.setGlobalKey)
router.post("/set/user/:key", controller.setUserKey)

// TODO: Data storage CRUD operations

//router.get("/keys", controller.getGlobalDataKey)
//router.get("/user/keys", controller.getUserDataKey)

export default router;