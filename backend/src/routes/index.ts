import { Router } from "express";
import { healthRouter } from "./health.route";
import { authRouter } from "./auth.route";
import { courseRouter } from "./course.route";
import { enrollmentRouter } from "./enrollment.route";
import { aiRouter } from "./ai.route";
import { attachTenant } from "../middlewares/tenant.middleware";

export const apiRouter = Router();

// Base Routes
apiRouter.use("/health", healthRouter);

// Multi-Tenant Middleware Shield 
// (Every route mounted after this will strictly require X-Tenant-ID header or a known subdomain)
apiRouter.use(attachTenant);

// Domain Routes
apiRouter.use("/auth", authRouter);
apiRouter.use("/courses", courseRouter);
apiRouter.use("/enrollments", enrollmentRouter);
apiRouter.use("/ai", aiRouter);
