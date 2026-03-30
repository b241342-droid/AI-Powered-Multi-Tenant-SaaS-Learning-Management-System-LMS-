import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Handle Prisma errors or other specific module errors here if needed
  
  console.error("❌ Unexpected Error:", err);

  return res.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
};
