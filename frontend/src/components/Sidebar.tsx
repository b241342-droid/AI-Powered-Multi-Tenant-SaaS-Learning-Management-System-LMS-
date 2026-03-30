"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Copy, LayoutDashboard, Settings, UserCircle } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";

export const Sidebar = () => {
  const pathname = usePathname();
  const { user } = useAuthStore();

  const role = user?.role || "STUDENT";

  const getLinks = () => {
    switch (role) {
      case "ADMIN":
        return [
          { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
          { name: "All Courses", href: "/admin/courses", icon: BookOpen },
          { name: "Tenant Settings", href: "/admin/settings", icon: Settings },
        ];
      case "INSTRUCTOR":
        return [
          { name: "My Dashboard", href: "/instructor/dashboard", icon: LayoutDashboard },
          { name: "Manage Courses", href: "/instructor/courses", icon: BookOpen },
          { name: "AI Generators", href: "/instructor/ai", icon: Copy },
        ];
      case "STUDENT":
      default:
        return [
          { name: "My Learning", href: "/student/dashboard", icon: BookOpen },
          { name: "Profile", href: "/student/profile", icon: UserCircle },
        ];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col fixed left-0 top-0 border-r border-slate-800">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white tracking-widest uppercase">LMS Portal</h2>
        <p className="mt-1 text-xs text-slate-500 font-mono tracking-wider">Tenant: {user?.organizationId?.slice(0, 8)}</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? "bg-indigo-600 shadow-lg shadow-indigo-500/20 text-white font-medium" 
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="flex items-center space-x-3 text-sm">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white font-semibold">
            {user?.email?.[0]?.toUpperCase()}
          </div>
          <div className="truncate">
            <p className="text-slate-200 font-medium truncate">{user?.email}</p>
            <p className="text-slate-500 text-xs">{role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
