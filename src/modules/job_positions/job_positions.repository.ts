import {
  CreateJobPositionInput,
  UpdateJobPositionInput,
} from "./job_positions.schema";
import { prisma } from "../../config/prisma";

export const createJobPosition = (
  data: CreateJobPositionInput,
  companyId: string,
) => {
  return prisma.job_positions.create({
    data: {
      company_id: companyId,
      title: data.title,
      description: data.description,
      salary: data.salary,
      location: data.location,
      modality: data.modality,
      url: data.url,
      skills: data.skills,
    },
  });
};

export const findAllJobPositions = () => {
  return prisma.job_positions.findMany({
    orderBy: {
      title: "asc",
    },
  });
};

export const findJobPositionById = (id: string) => {
  return prisma.job_positions.findUnique({
    where: {
      id,
    },
  });
};

export const findAllJobPositionsByCompanyId = (companyId: string) => {
  return prisma.job_positions.findMany({
    where: {
      company_id: companyId,
    },
    orderBy: {
      title: "asc",
    },
  });
};

export const updateJobPositionById = (
  id: string,
  data: UpdateJobPositionInput,
) => {
  return prisma.job_positions.update({
    where: { id },
    data,
  });
};

export const deleteJobPositionById = (id: string) => {
  return prisma.job_positions.delete({
    where: { id },
  });
};
