import { Request, Response, NextFunction } from "express";
import * as courseService from "../services/course.service";

export const createCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, description } = req.body;
    const course = await courseService.createCourse(title, description, req.user!.id, req.tenantId!);
    res.status(201).json({ status: "success", data: { course } });
  } catch (err) { next(err); }
};

export const getCourses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const courses = await courseService.getCourses(req.tenantId!);
    res.status(200).json({ status: "success", results: courses.length, data: { courses } });
  } catch (err) { next(err); }
};

export const getCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const course = await courseService.getCourseById(req.params.id, req.tenantId!);
    res.status(200).json({ status: "success", data: { course } });
  } catch (err) { next(err); }
};

export const updateCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const course = await courseService.updateCourse(req.params.id, req.tenantId!, req.user!.id, req.user!.role, req.body);
    res.status(200).json({ status: "success", data: { course } });
  } catch (err) { next(err); }
};

export const deleteCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await courseService.deleteCourse(req.params.id, req.tenantId!, req.user!.id, req.user!.role);
    res.status(204).send();
  } catch (err) { next(err); }
};

export const addModule = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, order } = req.body;
    const module = await courseService.addModule(req.params.courseId, req.tenantId!, title, order || 0);
    res.status(201).json({ status: "success", data: { module } });
  } catch (err) { next(err); }
};

export const addLesson = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, content, videoUrl, order } = req.body;
    const lesson = await courseService.addLesson(req.params.moduleId, req.tenantId!, title, content, videoUrl, order || 0);
    res.status(201).json({ status: "success", data: { lesson } });
  } catch (err) { next(err); }
};
