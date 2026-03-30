"use client";

import { PlayCircle, Clock } from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  description?: string;
  progress?: number;
  instructorName?: string;
}

export const CourseCard = ({ title, description, progress, instructorName }: CourseCardProps) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
      {/* Decorative Gradient Header */}
      <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 relative overflow-hidden flex items-center justify-center">
        <PlayCircle className="w-12 h-12 text-white/80 group-hover:scale-110 transition-transform duration-300" />
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{title}</h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-2 leading-relaxed">
          {description || "No description provided for this course module. Click to view detailed content."}
        </p>

        {instructorName && (
          <p className="mt-3 text-xs text-slate-400 font-medium tracking-wide">
            By {instructorName}
          </p>
        )}

        {/* Dynamic Progress Bar */}
        {progress !== undefined && (
          <div className="mt-5">
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-indigo-600">Overall Progress</span>
              <span className="text-slate-500">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white/20 w-full animate-pulse"></div>
              </div>
            </div>
          </div>
        )}

        {progress === undefined && (
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-medium text-slate-500">
            <Clock className="w-4 h-4 mr-2 text-slate-400" />
            <span>Self Paced</span>
          </div>
        )}
      </div>
    </div>
  );
};
