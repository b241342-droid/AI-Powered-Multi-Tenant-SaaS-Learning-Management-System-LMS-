import { prisma } from "./prisma.service";
import { AppError } from "../utils/AppError";

export const enrollStudent = async (userId: string, courseId: string, organizationId: string) => {
  // Check if course exists in this tenant
  const course = await prisma.course.findFirst({
    where: { id: courseId, organizationId }
  });

  if (!course) {
    throw new AppError("Course not found.", 404);
  }

  // Check for duplicate enrollment
  const existing = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId, courseId } }
  });

  if (existing) {
    throw new AppError("You are already enrolled in this course.", 400);
  }

  return prisma.enrollment.create({
    data: { userId, courseId, organizationId }
  });
};

export const getEnrolledCourses = async (userId: string, organizationId: string) => {
  const enrollments = await prisma.enrollment.findMany({
    where: { userId, organizationId },
    include: {
      course: {
        include: { instructor: { select: { id: true, email: true } } }
      }
    }
  });

  return enrollments.map(e => ({
    enrolledAt: e.enrolledAt,
    progress: e.progress,
    course: e.course
  }));
};

export const getCourseStudents = async (courseId: string, organizationId: string) => {
  // We don't necessarily need to check if course exists, the search will just return [] if bad
  const enrollments = await prisma.enrollment.findMany({
    where: { courseId, organizationId },
    include: {
      user: { select: { id: true, email: true, role: true } }
    }
  });

  return enrollments.map(e => ({
    progress: e.progress,
    enrolledAt: e.enrolledAt,
    student: e.user
  }));
};
