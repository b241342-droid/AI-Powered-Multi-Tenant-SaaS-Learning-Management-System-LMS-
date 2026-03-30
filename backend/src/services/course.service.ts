import { prisma } from "./prisma.service";
import { AppError } from "../utils/AppError";

// Courses
export const createCourse = async (title: string, description: string | undefined, instructorId: string, organizationId: string) => {
  return prisma.course.create({
    data: {
      title,
      description,
      instructorId,
      organizationId,
      published: false
    }
  });
};

export const getCourses = async (organizationId: string) => {
  return prisma.course.findMany({
    where: { organizationId },
    include: {
      instructor: { select: { id: true, email: true } },
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } }
      }
    }
  });
};

export const getCourseById = async (courseId: string, organizationId: string) => {
  const course = await prisma.course.findFirst({
    where: { id: courseId, organizationId },
    include: {
      instructor: { select: { id: true, email: true } },
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } }
      }
    }
  });

  if (!course) throw new AppError("Course not found in your tenant.", 404);
  return course;
};

export const updateCourse = async (courseId: string, organizationId: string, instructorId: string, role: string, data: any) => {
  const course = await getCourseById(courseId, organizationId);
  
  if (role !== "ADMIN" && course.instructorId !== instructorId) {
    throw new AppError("You can only modify courses you are the instructor of.", 403);
  }

  return prisma.course.update({
    where: { id: courseId },
    data
  });
};

export const deleteCourse = async (courseId: string, organizationId: string, instructorId: string, role: string) => {
  const course = await getCourseById(courseId, organizationId);

  if (role !== "ADMIN" && course.instructorId !== instructorId) {
    throw new AppError("You can only delete courses you are the instructor of.", 403);
  }

  return prisma.course.delete({ where: { id: courseId } });
};

// Modules & Lessons
export const addModule = async (courseId: string, organizationId: string, title: string, order: number) => {
  await getCourseById(courseId, organizationId); // Validates existence & tenant
  return prisma.module.create({
    data: { courseId, title, order, organizationId }
  });
};

export const addLesson = async (moduleId: string, organizationId: string, title: string, content: string | undefined, videoUrl: string | undefined, order: number) => {
  const mod = await prisma.module.findFirst({ where: { id: moduleId, organizationId }});
  if (!mod) throw new AppError("Module not found in your tenant.", 404);

  return prisma.lesson.create({
    data: { moduleId, title, content, videoUrl, order, organizationId }
  });
};
