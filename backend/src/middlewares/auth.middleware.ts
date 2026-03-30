import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { verifyToken } from "../utils/jwt";
import { prisma } from "../services/prisma.service";
import { JwtPayload } from "jsonwebtoken";

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // 1. Check if token exists in headers
    let token: string | undefined;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return next(new AppError("You are not logged in. Please pass a Bearer token.", 401));
    }

    // 2. Verification of token
    const decoded = verifyToken(token) as JwtPayload;

    // 3. Ensure user still exists and belongs to the active tenant domain
    const currentUser = await prisma.user.findUnique({
      where: { id: decoded.id }
    });

    if (!currentUser) {
      return next(new AppError("The user belonging to this token no longer exists.", 401));
    }

    // 4. Multi-Tenant Cross-Check: User must belong to the active tenant in `req.tenantId`
    if (req.tenantId && currentUser.organizationId !== req.tenantId) {
      return next(new AppError("You are not authorized to act within this tenant domain.", 403));
    }

    // Access Granted - Attach user to request
    req.user = currentUser;
    next();
  } catch (err) {
    next(err);
  }
};

// Extensible RBAC Wrapper factory
export const restrictTo = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError("You do not have permission to perform this action.", 403));
    }
    next();
  };
};
