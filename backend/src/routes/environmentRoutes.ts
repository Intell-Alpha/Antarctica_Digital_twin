import { Router } from "express";
import { getEnvironment, syncEnvironmentLive } from "../controllers/environmentController";
import { rateLimiter } from "../middleware/rateLimiter";

const router = Router();

router.get("/", getEnvironment);
router.post("/sync", rateLimiter, syncEnvironmentLive);

export default router;
