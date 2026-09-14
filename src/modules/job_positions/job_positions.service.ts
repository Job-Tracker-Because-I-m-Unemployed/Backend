import CustomError from "../../errors/CustomError";
import {
  createJobPosition,
  deleteJobPositionById,
  findAllJobPositions,
  findAllJobPositionsByCompanyId,
  findJobPositionById,
  updateJobPositionById,
} from "./job_positions.repository";
import {
  CreateJobPositionInput,
  UpdateJobPositionInput,
} from "./job_positions.schema";

export const createJobPositionService = async (
  data: CreateJobPositionInput,
  companyId: string,
) => {
  return createJobPosition(data, companyId);
};

export const updateJobPositionService = async (
  id: string,
  data: UpdateJobPositionInput,
) => {
  await getJobPositionById(id);

  return updateJobPositionById(id, data);
};

export const getAllJobPositions = async () => {
  return findAllJobPositions();
};

export const getJobPositionById = async (id: string) => {
  const jobPosition = await findJobPositionById(id);

  if (!jobPosition) {
    throw new CustomError(404, `La vacante con id ${id} no existe`);
  }

  return jobPosition;
};

export const getJobPositionsByCompanyId = async (companyId: string) => {
  return findAllJobPositionsByCompanyId(companyId);
};

export const deleteJobPositionByIdService = async (id: string) => {
  await getJobPositionById(id);

  return deleteJobPositionById(id);
};
