import { Hono } from "hono";
import * as controller from "./storageController.ts"
import { filterDeleteMethods } from "../../middleware/deleteMethods.ts";

const router = new Hono()

router.get("/keys/:pattern", controller.getGlobalKeys);
router.get("/keys/user/:pattern", controller.getUserKeys);

router.get("/data/:key", controller.getGlobalDataKey);
router.get("/data/user/:key", controller.getUserDataKey);

router.post("/data", controller.setGlobalKey);
router.post("/data/user", controller.setUserKey);

router.put("/data", controller.updateGlobalKey);
router.put("/data/user", controller.updateUserKey);

router.use('*', filterDeleteMethods);

router.delete("/data/:key", controller.removeGlobalKey);
router.delete("/data/user/:key", controller.removeUserKey);

export default router;