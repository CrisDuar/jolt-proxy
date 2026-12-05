import { Hono } from "hono";
import * as controller from "./trophiesController.ts"
import { filterDeleteMethods } from "../../middleware/deleteMethods.ts";

const router = new Hono()

router.query("/", controller.getTrophies);
router.post("/", controller.addTrophy);

router.use('*', filterDeleteMethods);

router.delete("/:trophyId", controller.deleteTrophy);

export default router;