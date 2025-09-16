import React, { useState, ReactNode } from "react";
import Topbar from "@/components/Topbar";
import { NavLink, Outlet } from "react-router-dom";
import { Home, Heart, User, LogOut } from "lucide-react";

interface DonorLayoutProps {
  children?: ReactNode;
}

export default function DonorLayout({ children }: DonorLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { to: "/donor-dashboard", label: "Overview", icon: <Home size={18} /> },
    { to: "/donor-dashboard/donations", label: "My Donations", icon: <Heart size={18} /> },
    { to: "/donor-dashboard/profile", label: "Profile", icon: <User size={18} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-[var(--card)] border-r border-slate-200 dark:border-slate-700 p-4 hidden md:flex flex-col transition-colors duration-300">
        <h2 className="text-xl font-semibold mb-6">
          Donor Panel
        </h2>
        <nav className="flex-1 flex flex-col gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-md transition ${
                  isActive
                    ? "bg-primary text-white"
                    : "hover:bg-slate-200 dark:hover:bg-slate-700"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 rounded-md mt-auto text-red-600 hover:bg-red-100 dark:hover:bg-red-800"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {/* Content area */}
      <div className="flex flex-col flex-1">
        <Topbar />
        <main className="flex-1 overflow-y-auto scrollbar-none p-6">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
