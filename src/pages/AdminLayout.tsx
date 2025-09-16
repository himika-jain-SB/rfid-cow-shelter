import React, { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import Topbar from "../components/Topbar";
import AdminSidebar from "../components/Sidebar";

interface AdminLayoutProps {
  children?: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Topbar with Notifications */}
        <Topbar showNotifications={true} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto scrollbar-none p-6">
          {children ? children : <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
