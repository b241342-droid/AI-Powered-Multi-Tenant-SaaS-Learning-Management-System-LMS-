import { Request, Response, NextFunction } from "express";
import { signup, login } from "../services/auth.service";
import { AppError } from "../utils/AppError";
import { Role } from "@prisma/client";

export const handleSignup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password, role } = req.body;
    
    // We expect the tenantId to be extracted by the tenant.middleware
    const organizationId = req.tenantId;

    if (!email || !password || !organizationId) {
      throw new AppError("Email, password, and active tenant context are required.", 400);
    }

    const _role = role ? (role as Role) : Role.STUDENT;

    const { user, token } = await signup(email, password, _role, organizationId);

    // Filter out password for response
    const { passwordHash, ...userRes } = user;

    res.status(201).json({
      status: "success",
      token,
      data: {
        user: userRes,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const handleLogin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const organizationId = req.tenantId;

    if (!email || !password || !organizationId) {
      throw new AppError("Email, password, and active tenant context are required.", 400);
    }

    const { user, token } = await login(email, password, organizationId);

    // Filter out password for response
    const { passwordHash, ...userRes } = user;

    res.status(200).json({
      status: "success",
      token,
      data: { user: userRes },
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req: Request, res: Response) => {
  // `req.user` is populated by `protect` middleware
  res.status(200).json({
    status: "success",
    data: {
      user: req.user,
    },
  });
};
