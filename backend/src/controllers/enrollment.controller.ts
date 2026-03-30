import { Request, Response, NextFunction } from "express";
import * as enrollmentService from "../services/enrollment.service";

export const enroll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { courseId } = req.body;
    const enrollment = await enrollmentService.enrollStudent(req.user!.id, courseId, req.tenantId!);
    res.status(201).json({ status: "success", data: { enrollment } });
  } catch (err) { next(err); }
};

export const getMyCourses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const courses = await enrollmentService.getEnrolledCourses(req.user!.id, req.tenantId!);
    res.status(200).json({ status: "success", results: courses.length, data: { courses } });
  } catch (err) { next(err); }
};

export const getCourseStudents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const students = await enrollmentService.getCourseStudents(req.params.courseId, req.tenantId!);
    res.status(200).json({ status: "success", results: students.length, data: { students } });
  } catch (err) { next(err); }
};
