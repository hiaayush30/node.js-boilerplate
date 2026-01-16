import { Router } from "express";
import { infoController } from "../../controllers/index.js"

const router = Router();

router.all("/info", infoController.info)

export default router;