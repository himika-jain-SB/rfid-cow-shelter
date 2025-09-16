import { useStore } from "@/store/useStore";
import { Search, Sun, Moon, Bell, User } from "lucide-react";
import logo from "../assets/logo.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const toggleTheme = useStore((s) => s.toggleTheme);
  const darkMode = useStore((s) => s.darkMode);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [hasNewNotif, setHasNewNotif] = useState(true); // Red dot indicator
  const navigate = useNavigate();

  // Get user role from localStorage
  const userRole = localStorage.getItem("userRole");

  // Roles allowed to see notifications
  const showNotifications = ["Admin", "Vet", "Caretaker", "DonorManager", "Auditor"].includes(userRole || "");

  // Dummy notification
  const notifications = [
    { id: 1, text: "The donation has been made. ", link: "/donations" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
  };

  const handleViewDetails = (link: string) => {
    setNotifOpen(false);
    setHasNewNotif(false); // clear red dot after viewing
    navigate(link);
  };

  return (
    <header className="sticky top-0 z-10 bg-white/70 dark:bg-slate-900/70 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo & Search */}
        <div className="flex items-center gap-4 w-full max-w-4xl">
          <img src={logo} alt="Company Logo" className="h-10 w-auto" />
          <div className="flex items-center gap-2 flex-1">
            <Search size={18} className="text-slate-600 dark:text-slate-300" />
            <input
              className="input flex-1 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-300 dark:border-slate-700 rounded px-3 py-1"
              placeholder="Search animals, tags, donors..."
            />
          </div>
        </div>

        {/* Notification, Theme Toggle & Profile */}
        <div className="flex items-center gap-4 relative">
          {/* Notification Bell (only for specific roles) */}
          {showNotifications && (
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 relative"
              >
                <Bell size={20} className="text-slate-700 dark:text-slate-200" />
                {hasNewNotif && (
                  <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500"></span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-lg z-50">
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className="px-4 py-2 text-sm text-slate-800 dark:text-slate-200"
                      >
                        {n.text}
                        <span
                          className="font-bold text-blue-600 cursor-pointer hover:underline ml-1"
                          onClick={() => handleViewDetails(n.link)}
                        >
                          View Details
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="px-4 py-2 text-sm text-slate-500">
                      No notifications
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Theme Toggle */}
          <button
            className="flex items-center gap-1 btn bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-200 px-3 py-1 rounded"
            onClick={toggleTheme}
          >
            {darkMode ? <Moon size={16} /> : <Sun size={16} />}
      
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <User size={20} className="text-slate-700 dark:text-slate-200" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-lg z-50">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
