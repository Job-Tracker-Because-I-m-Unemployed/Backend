import { NextFunction, Request, Response } from "express";
import CustomError from "../errors/CustomError";

export const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof CustomError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  if (error instanceof Error) {
    return res.status(500).json({
      message: error.message,
    });
  }

  return res.status(500).json({
    message: "Error inesperado",
  });
};
