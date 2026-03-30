import { Router } from "express";
import { handleSignup, handleLogin, getMe } from "../controllers/auth.controller";
import { protect, restrictTo } from "../middlewares/auth.middleware";

export const authRouter = Router();

// Publicly available (must still pass through Tenant middleware generally, depending on index.ts)
authRouter.post("/signup", handleSignup);
authRouter.post("/login", handleLogin);

// Protected routes inside this tenant
authRouter.use(protect); // Enforce bearer token on all below

authRouter.get("/me", getMe);

// Example restrictTo usage protecting an admin-only endpoint
authRouter.get("/admin-dashboard", restrictTo("ADMIN"), (req, res) => {
  res.status(200).json({ status: "success", message: "Welcome Admin!" });
});
