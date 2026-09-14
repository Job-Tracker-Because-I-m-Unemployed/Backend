import { NextFunction, Request, Response } from "express";

import {
  JobPositionSchema,
  UpdateJobPositionSchema,
} from "./job_positions.schema";

import {
  createJobPositionService,
  deleteJobPositionByIdService,
  getAllJobPositions,
  getJobPositionsByCompanyId,
  updateJobPositionService,
} from "./job_positions.service";

export const getAllJobPositionsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const jobPositions = await getAllJobPositions();

    return res.status(200).json({
      message: "Vacantes obtenidas con éxito",
      data: jobPositions,
    });
  } catch (error) {
    next(error);
  }
};

export const createJobPositionController = async (
  req: Request<{ companyId: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { companyId } = req.params;

    if (!companyId) {
      return res.status(400).json({
        message:
          "No se ha proporcionado el id de la compañía a la cual pertenece la vacante",
        data: [],
      });
    }

    const result = JobPositionSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Datos inválidos",
        error: result.error,
      });
    }

    const jobPosition = await createJobPositionService(result.data, companyId);

    return res.status(201).json({
      message: "Vacante creada con éxito",
      data: jobPosition,
    });
  } catch (error) {
    next(error);
  }
};

export const getJobPositionsByCompanyIdController = async (
  req: Request<{ companyId: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { companyId } = req.params;

    if (!companyId) {
      return res.status(400).json({
        message:
          "No se ha proporcionado el id de la compañía a la cual pertenece la vacante",
        data: [],
      });
    }

    const jobPositions = await getJobPositionsByCompanyId(companyId);

    return res.status(200).json({
      message: `Vacantes pertenecientes a la compañía ${companyId} obtenidas con éxito`,
      data: jobPositions,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteJobPositionByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "No se proporcionó un id",
      });
    }

    await deleteJobPositionByIdService(id);

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const updateJobPositionController = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "No se proporcionó un id",
      });
    }

    const result = UpdateJobPositionSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Datos incorrectos o vacíos",
        error: result.error,
      });
    }

    const jobPosition = await updateJobPositionService(id, result.data);

    return res.status(200).json({
      message: "La vacante se ha actualizado correctamente",
      data: jobPosition,
    });
  } catch (error) {
    next(error);
  }
};
