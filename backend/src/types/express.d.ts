import { User } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      tenantId?: string;
      user?: User;
    }
  }
}
