import { Router } from "express";
import * as aiController from "../controllers/ai.controller";
import { protect, restrictTo } from "../middlewares/auth.middleware";

export const aiRouter = Router();

// Only Instructors and Admins should be utilizing AI generation capabilities directly against their assets
aiRouter.use(protect);
aiRouter.use(restrictTo("ADMIN", "INSTRUCTOR"));

aiRouter.get("/course/:courseId/summary", aiController.getCourseSummary);
aiRouter.get("/lesson/:lessonId/quiz", aiController.getLessonQuiz);
