import { Router } from "express";
import * as courseController from "../controllers/course.controller";
import { protect, restrictTo } from "../middlewares/auth.middleware";

export const courseRouter = Router();

// JWT Protection required for all Course queries
courseRouter.use(protect);

// GET paths open to any authenticated user within the tenant
courseRouter.get("/", courseController.getCourses);
courseRouter.get("/:id", courseController.getCourse);

// Modification paths restricted to Admins and Instructors
courseRouter.use(restrictTo("ADMIN", "INSTRUCTOR"));

courseRouter.post("/", courseController.createCourse);
courseRouter.patch("/:id", courseController.updateCourse);
courseRouter.delete("/:id", courseController.deleteCourse);

// Add nested resources
courseRouter.post("/:courseId/modules", courseController.addModule);
courseRouter.post("/modules/:moduleId/lessons", courseController.addLesson);
