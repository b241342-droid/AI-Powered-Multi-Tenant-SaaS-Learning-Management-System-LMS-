import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const signToken = (id: string, role: string, organizationId: string): string => {
  return jwt.sign(
    { id, role, organizationId },
    env.JWT_SECRET,
    { expiresIn: "7d" } // Token expires in 7 days
  );
};

export const verifyToken = (token: string): jwt.JwtPayload | string => {
  return jwt.verify(token, env.JWT_SECRET);
};
