import { Router } from "express";
import { generateCareerPlan, getCareerCatalog, seedCareers } from "../controllers/careerController.js";

const router = Router();

router.get("/careers", getCareerCatalog);
router.post("/careers/seed", seedCareers);
router.post("/analyze", generateCareerPlan);

export default router;
