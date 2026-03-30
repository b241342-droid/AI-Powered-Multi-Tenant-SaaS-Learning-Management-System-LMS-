"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { CourseCard } from "@/components/CourseCard";
import { Plus, Users, Sparkles, Wand2 } from "lucide-react";

export default function InstructorDashboard() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses");
        setCourses(res.data.data.courses || []);
      } catch (err) {
        console.error("Failed to fetch instructor courses", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="space-y-8">
      {/* Action Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-indigo-600 mb-2 font-semibold tracking-wider text-sm uppercase">
            <Users className="w-5 h-5" />
            <span>Instructor Console</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Course Operations</h1>
          <p className="text-slate-500 mt-2">Manage your published materials, or generate content using Gemini AI.</p>
        </div>
        
        <div className="mt-6 md:mt-0 flex flex-col space-y-3 shrink-0">
          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md">
            <Plus className="w-5 h-5" />
            <span>Create Course</span>
          </button>
          
          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-medium rounded-xl transition-all shadow-md shadow-fuchsia-500/20">
            <Sparkles className="w-5 h-5" />
            <span>AI Bulk Generator</span>
          </button>
        </div>
      </div>

      {/* Course List */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-200 pb-2">My Teaching Catalog</h2>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map(i => <div key={i} className="bg-slate-200 h-64 rounded-xl"></div>)}
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-slate-200 border-dashed relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent"></div>
            <Wand2 className="w-16 h-16 text-indigo-200 mx-auto mb-6 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-xl font-bold text-slate-700">Your classroom is empty</h3>
            <p className="text-slate-500 mt-2 max-w-sm mx-auto">Create your first Course module to start engaging with enrolled students.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course: any) => (
              <div key={course.id} className="relative group">
                <CourseCard 
                  id={course.id}
                  title={course.title}
                  description={course.description}
                  // Instructors see self-paced or admin tags, not their own progress 
                />
                
                {/* AI Hover Action overlay */}
                <div className="absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white border border-slate-200 rounded-full shadow-lg p-2 z-10">
                   <button title="Generate AI Course Summary" className="text-fuchsia-600 hover:text-fuchsia-800 transition block p-1 bg-fuchsia-50 rounded-full">
                     <Sparkles className="w-4 h-4" />
                   </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
