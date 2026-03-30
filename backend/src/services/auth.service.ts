import bcrypt from "bcryptjs";
import { prisma } from "./prisma.service";
import { AppError } from "../utils/AppError";
import { signToken } from "../utils/jwt";
import { Role } from "@prisma/client";

export const signup = async (
  email: string,
  passwordRaw: string,
  role: Role,
  organizationId: string
) => {
  // Check if organization exists first
  const organization = await prisma.organization.findUnique({
    where: { id: organizationId }
  });

  if (!organization) {
    throw new AppError("Invalid organization ID provided.", 400);
  }

  // Check if user already exists
  const existingUser = await prisma.user.findFirst({
    where: { email, organizationId }
  });

  if (existingUser) {
    throw new AppError("A user with this email already exists in this organization.", 400);
  }

  // Hash Password
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(passwordRaw, salt);

  // Create User
  const newUser = await prisma.user.create({
    data: {
      email,
      passwordHash,
      role,
      organizationId,
    }
  });

  // Generate Token
  const token = signToken(newUser.id, newUser.role, newUser.organizationId);

  return { user: newUser, token };
};

export const login = async (
  email: string,
  passwordRaw: string,
  organizationId: string
) => {
  // Find User logically isolated to their tenant
  const user = await prisma.user.findFirst({
    where: { email, organizationId }
  });

  if (!user) {
    throw new AppError("Incorrect email or password.", 401);
  }

  // Compare Password
  const isMatch = await bcrypt.compare(passwordRaw, user.passwordHash);

  if (!isMatch) {
    throw new AppError("Incorrect email or password.", 401);
  }

  // Generate Token
  const token = signToken(user.id, user.role, user.organizationId);

  return { user, token };
};
