import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  Utensils,
  Bell,
  FileBarChart2,
  ScanLine,
  HeartHandshake,
  Settings,
  PawPrint,
  MapPin,
  Wallet // <-- Financial/Donations icon
} from "lucide-react";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/animals", label: "Animals", icon: PawPrint },
  { to: "/health", label: "Health", icon: Stethoscope },
  { to: "/feeding", label: "Feeding", icon: Utensils },
  { to: "/donors", label: "Donors", icon: HeartHandshake },
  { to: "/movement", label: "Movement", icon: MapPin },
  { to: "/reports", label: "Reports", icon: FileBarChart2 },
  { to: "/alerts", label: "Alerts", icon: Bell },
  { to: "/scans", label: "Tag Scans", icon: ScanLine },
  { to: "/security", label: "Security & Audit", icon: Settings },

  // --- Added Financial/Donations page ---
  { to: "/donations", label: "Donations", icon: Wallet },
];

export default function Sidebar() {
  return (
    <aside className="h-screen sticky top-0 p-4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
      <div className="text-xl font-semibold mb-6">RFID Animal</div>
      <nav className="space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl ${
                isActive
                  ? "bg-primary text-white"
                  : "hover:bg-slate-100 dark:hover:bg-slate-700"
              }`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
