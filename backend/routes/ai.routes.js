import { Router } from "express";
import * as aiController from "../controllers/ai.controllers.js";

const router = Router();

router.post("/planner", aiController.planner);
router.post("/generate-ui", aiController.generateUI);
router.post("/review-code", aiController.reviewCode);

export default router;