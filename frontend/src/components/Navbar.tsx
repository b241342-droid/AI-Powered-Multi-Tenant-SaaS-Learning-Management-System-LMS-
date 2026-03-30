"use client";

import { useAuthStore } from "@/store/auth.store";
import { LogOut, Bell } from "lucide-react";
import { useRouter } from "next/navigation";

export const Navbar = () => {
  const { logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login"); // Edge middleware handles the rest instantly
  };

  return (
    <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200">
      <div className="flex-1">
        {/* Breadcrumbs or Search could go here in actual implementation */}
        <h1 className="text-lg font-semibold text-slate-800">Workspace</h1>
      </div>

      <div className="flex items-center space-x-6">
        <button className="text-slate-400 hover:text-slate-600 transition">
          <Bell className="w-5 h-5" />
        </button>
        <div className="w-px h-6 bg-slate-200"></div>
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-2 text-sm text-red-600 hover:text-red-700 font-medium transition"
        >
          <span>Logout</span>
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
