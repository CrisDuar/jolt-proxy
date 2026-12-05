import { Hono } from "hono";
import * as controller from "./scoreController.ts"
import { allowDeleteMethods } from "../../config.ts";

const router = new Hono()

router.query("/me", controller.getUserScore);
router.query("/guest", controller.getGuestScore);
router.query("/global", controller.getGlobalScore);

router.post("/me", controller.addUserScore);
router.post("/guest", controller.addGuestScore);

router.get("/tables", controller.getTables);

router.get("/rank/:tableId/:sort", controller.getRank);

export default router;