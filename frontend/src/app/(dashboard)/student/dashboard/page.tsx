"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { CourseCard } from "@/components/CourseCard";
import { BookOpen, GraduationCap, LayoutDashboard } from "lucide-react";

export default function StudentDashboard() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await api.get("/enrollments/my-courses");
        setCourses(res.data.data.courses || []);
      } catch (err) {
        console.error("Failed to fetch enrollments", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyCourses();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-500 rounded-2xl p-8 text-white flex items-center justify-between shadow-xl shadow-indigo-500/20">
        <div className="max-w-xl">
          <div className="flex items-center space-x-2 text-indigo-100 mb-2 font-medium tracking-wide text-sm uppercase">
            <GraduationCap className="w-5 h-5" />
            <span>Student Portal</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome to your Learning Dashboard</h1>
          <p className="text-indigo-100 text-lg">Pick up where you left off and complete your modules.</p>
        </div>
        <div className="hidden lg:block bg-white/20 p-4 rounded-full backdrop-blur-sm">
          <BookOpen className="w-16 h-16 text-white" />
        </div>
      </div>

      <div>
        <div className="flex items-center space-x-2 mb-6">
          <LayoutDashboard className="w-5 h-5 text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-800">My Enrolled Courses</h2>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-slate-200 h-64 rounded-xl"></div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-slate-200 border-dashed">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-700">No active enrollments</h3>
            <p className="text-slate-500 mt-2">Browse the catalog to find a course.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((item: any) => (
              <CourseCard 
                key={item.course.id}
                id={item.course.id}
                title={item.course.title}
                description={item.course.description}
                progress={item.progress}
                instructorName={item.course.instructor?.email}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
