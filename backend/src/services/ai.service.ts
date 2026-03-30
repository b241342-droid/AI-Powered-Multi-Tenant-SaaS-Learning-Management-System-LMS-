import { GoogleGenerativeAI } from "@google/generative-ai";
import { prisma } from "./prisma.service";
import { AppError } from "../utils/AppError";

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY || "Missing_API_KEY";
const genAI = new GoogleGenerativeAI(apiKey);

export const generateCourseSummary = async (courseId: string, organizationId: string) => {
  const course = await prisma.course.findFirst({
    where: { id: courseId, organizationId },
    include: { modules: { include: { lessons: true } } }
  });

  if (!course) throw new AppError("Course not found.", 404);

  let courseContext = `Course Title: ${course.title}\nDescription: ${course.description || "N/A"}\n\nModules:\n`;
  course.modules.forEach(m => {
    courseContext += `- ${m.title}\n`;
    m.lessons.forEach(l => {
      courseContext += `  * ${l.title}: ${l.content || "Video Content"}\n`;
    });
  });

  const prompt = `Based on the following course structure, write a compelling, 3-paragraph summary that can be used to advertise the course to students:\n\n${courseContext}`;

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
  const result = await model.generateContent(prompt);
  
  return result.response.text();
};

export const generateQuizForLesson = async (lessonId: string, organizationId: string) => {
  const lesson = await prisma.lesson.findFirst({
    where: { id: lessonId, organizationId }
  });

  if (!lesson) throw new AppError("Lesson not found.", 404);
  
  if (!lesson.content && !lesson.title) {
    throw new AppError("Lesson has no text content to generate a quiz from.", 400);
  }

  const prompt = `Create a 3-question multiple choice quiz based strictly on the following lesson content. 
  Output ONLY raw JSON format matching this schema: 
  [{ "question": "", "options": ["", "", "", ""], "answer": "" }]
  
  Lesson Title: ${lesson.title}
  Content: ${lesson.content}`;

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const result = await model.generateContent(prompt);
  
  let rawJson = result.response.text().trim();
  
  // Clean potentially Markdown-wrapped JSON backticks
  rawJson = rawJson.replace(/```json/g, "").replace(/```/g, "").trim();

  try {
    return JSON.parse(rawJson);
  } catch(e) {
    throw new AppError("Failed to parse AI quiz generation.", 500);
  }
};
