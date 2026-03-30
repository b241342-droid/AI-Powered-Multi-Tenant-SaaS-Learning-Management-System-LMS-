import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { prisma } from "../services/prisma.service";

export const attachTenant = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // 1. Check explicitly provided header (used primarily by mobile apps or direct API calls)
    const headerTenant = req.headers["x-tenant-id"] as string;

    // 2. Check subdomain if not provided via header (e.g. org1.lms.com -> org1)
    let domainTenant: string | undefined;
    const host = req.headers.host;
    if (host) {
      const parts = host.split(".");
      // Basic check, assume subdomains are at least 3 parts (tenant.domain.com)
      if (parts.length >= 3) {
        domainTenant = parts[0];
      }
    }

    const tenantIdentifier = headerTenant || domainTenant;

    if (!tenantIdentifier) {
      return next(new AppError("Tenant identification missing. Please provide X-Tenant-ID header or use a valid subdomain.", 400));
    }

    // Attempt to lookup Organization by either ID or Domain
    const organization = await prisma.organization.findFirst({
      where: {
        OR: [
          { id: tenantIdentifier },
          { domain: tenantIdentifier }
        ]
      }
    });

    if (!organization) {
      return next(new AppError("Tenant not found.", 404));
    }

    // Attach tenantId to the request for all downstream controllers and middlewares
    req.tenantId = organization.id;

    next();
  } catch (error) {
    next(error);
  }
};
