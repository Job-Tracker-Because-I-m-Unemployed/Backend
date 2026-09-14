import { Router } from "express";

import companiesRoutes from "../modules/companies/companies.routes";
import jobpositionsRoutes from "../modules/job_positions/job_positions.routes";

const router = Router();

router.use("/companies", companiesRoutes);
router.use("/job_positions", jobpositionsRoutes);

export default router;
