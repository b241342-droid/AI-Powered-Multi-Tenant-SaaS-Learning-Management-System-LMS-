import { Request, Response, NextFunction } from "express";
import * as aiService from "../services/ai.service";

export const getCourseSummary = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { courseId } = req.params;
    const summary = await aiService.generateCourseSummary(courseId, req.tenantId!);
    res.status(200).json({ status: "success", data: { summary } });
  } catch (err) { next(err); }
};

export const getLessonQuiz = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { lessonId } = req.params;
    const quiz = await aiService.generateQuizForLesson(lessonId, req.tenantId!);
    res.status(200).json({ status: "success", data: { quiz } });
  } catch (err) { next(err); }
};
