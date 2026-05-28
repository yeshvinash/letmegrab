import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/Header/Header";
import { cn } from "../utils/cn";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-300 ">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 xl:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed xl:relative inset-y-0 left-0 z-50 shrink-0 border-r border-gray-100 bg-white transition-all duration-300 ease-in-out overflow-visible ",
          collapsed ? "xl:w-[80px]" : "xl:w-[286px]",
          sidebarOpen
            ? "translate-x-0 w-[260px] lg:w-[286px]"
            : "-translate-x-full xl:translate-x-0"
        )}
      >
        <Sidebar
          onClose={() => setSidebarOpen(false)}
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
      </aside>

      {/* Main dashboard area */}
      <div className={cn("flex flex-1 flex-col min-w-0  overflow-hidden")}>
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden p-4 lg:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
