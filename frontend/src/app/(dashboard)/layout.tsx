import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-50 font-sans tracking-tight">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-10 mt-16 lg:mt-0 xl:mt-0 2xl:mt-0">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 ease-in-out">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
