import { Router } from "express";
import v1Routes from "./v1/index.js";

const router = Router();

router.use("/v1",v1Routes);  // /api/v1 routes will be handled by v1Routes

export default router;