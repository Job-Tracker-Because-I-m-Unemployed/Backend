import { Router } from "express";

import {
  createJobPositionController,
  deleteJobPositionByIdController,
  getAllJobPositionsController,
  getJobPositionsByCompanyIdController,
  updateJobPositionController,
} from "./job_positions.controllers";
const router = Router();

router.get("/", getAllJobPositionsController);
router.post("/:companyId", createJobPositionController);
router.patch("/:id", updateJobPositionController);
router.get("/:companyId", getJobPositionsByCompanyIdController);
router.delete("/:id", deleteJobPositionByIdController);

export default router;
