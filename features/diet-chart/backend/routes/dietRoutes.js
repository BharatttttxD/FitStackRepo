import { Router } from "express";
import { getDietPlan, getDietPlanPdf } from "../controllers/dietController.js";

const router = Router();

/**
 * POST /diet-plan
 * @desc  Returns a personalised 7-day Indian diet plan as JSON.
 * @body  { age, weight, height, goal }
 */
router.post("/diet-plan", getDietPlan);

/**
 * POST /diet-plan-pdf
 * @desc  Returns a personalised 7-day Indian diet plan as a downloadable PDF.
 * @body  { age, weight, height, goal }
 */
router.post("/diet-plan-pdf", getDietPlanPdf);

export default router;
