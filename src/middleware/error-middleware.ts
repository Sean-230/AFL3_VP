import { Request, Response, NextFunction } from "express";
import { ResponseError } from "../error/response-error";
import { ZodError, ZodIssue } from "zod";

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof ResponseError) {
    res.status(error.status).json({
      errors: error.message,
    });
  } else if (error instanceof ZodError) {
    res.status(400).json({
      errors: error.issues.map((err: ZodIssue) => ({
        path: err.path.join("."),
        message: err.message,
      })),
    });
  } else {
    res.status(500).json({
      errors: error.message,
    });
  }
};
