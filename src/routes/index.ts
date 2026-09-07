import { Router } from "express";

import companiesRoutes from "../modules/companies/companies.routes";

const router = Router();

router.use("/companies", companiesRoutes);
export default router;
