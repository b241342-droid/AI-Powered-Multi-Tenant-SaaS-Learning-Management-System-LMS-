import { Request, Response } from "express";

export const getHealthStatus = async (req: Request, res: Response) => {
  return res.status(200).json({
    status: "success",
    message: "Server is healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
};
