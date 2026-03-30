import { Router } from "express";
import * as enrollmentController from "../controllers/enrollment.controller";
import { protect, restrictTo } from "../middlewares/auth.middleware";

export const enrollmentRouter = Router();

// Shield all endpoints
enrollmentRouter.use(protect);

// My Courses (Open to anyone enrolled)
enrollmentRouter.get("/my-courses", enrollmentController.getMyCourses);

// Enroll (Generally just for students, though anyone could enroll)
enrollmentRouter.post("/", restrictTo("STUDENT"), enrollmentController.enroll);

// View Students in Course (Admin/Instructor)
enrollmentRouter.get("/:courseId/students", restrictTo("ADMIN", "INSTRUCTOR"), enrollmentController.getCourseStudents);
