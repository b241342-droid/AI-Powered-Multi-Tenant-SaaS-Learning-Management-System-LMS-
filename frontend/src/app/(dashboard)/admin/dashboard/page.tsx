"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { CourseCard } from "@/components/CourseCard";
import { Database, ShieldAlert, BarChart } from "lucide-react";

export default function AdminDashboard() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Admin has access to view all courses published globally in their tenant
    const fetchAllData = async () => {
      try {
        const res = await api.get("/courses");
        setCourses(res.data.data.courses || []);
      } catch (err) {
        console.error("Admin fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Admin Action Area */}
      <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 relative overflow-hidden flex flex-col md:flex-row justify-between items-center text-white shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Database className="w-64 h-64" />
        </div>
        
        <div className="relative z-10 w-full mb-8 md:mb-0">
          <div className="inline-flex items-center space-x-2 bg-rose-500/20 text-rose-300 px-4 py-1.5 rounded-full font-semibold uppercase tracking-widest text-xs mb-4">
            <ShieldAlert className="w-4 h-4" />
            <span>Root Administrator</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">System Overseer</h1>
          <p className="mt-4 text-slate-400 text-lg max-w-lg leading-relaxed">
            Monitor compliance, enforce global configurations, and review active curriculums deployed across the organization node.
          </p>
        </div>

        <div className="relative z-10 w-full md:w-auto shrink-0 bg-slate-800/50 backdrop-blur-md p-6 rounded-2xl border border-slate-700">
           <div className="text-4xl font-black tabular-nums text-white flex items-center mb-1">
             {loading ? <span className="animate-pulse bg-slate-700 text-transparent rounded">000</span> : courses.length}
             <BarChart className="ml-4 w-10 h-10 text-rose-500" />
           </div>
           <p className="text-slate-400 font-medium">Active Curriculums Hosted</p>
        </div>
      </div>

      {/* Directory Listing */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
          Tenant Directory
          <span className="ml-3 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold font-mono">LIVE / PUBLISHED</span>
        </h2>
        
        {loading ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
             {[1, 2, 3].map(i => <div key={i} className="bg-slate-100 h-64 rounded-xl border border-slate-200"></div>)}
           </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
             <Database className="w-12 h-12 text-slate-300 mx-auto mb-4" />
             <h3 className="text-lg font-bold text-slate-700">Database Empty</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course: any) => (
               <div key={course.id} className="relative ring-1 ring-slate-100 rounded-xl">
                  <CourseCard 
                    id={course.id}
                    title={course.title}
                    description={course.description}
                    instructorName={course.instructor?.email}
                  />
                  {/* Admin specific override overlay */}
                  <div className="absolute top-2 right-2 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow">
                    SUPERUSER
                  </div>
               </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
