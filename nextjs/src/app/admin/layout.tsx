"use client";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  UserPlus,
  Stethoscope,
  FlaskConical,
  Pill,
  FileText,
  ClipboardList,
  Warehouse,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { name: "Register Doctor", icon: Stethoscope, path: "/admin/register_doctor" },
  { name: "Register Lab", icon: FlaskConical, path: "/admin/register_lab" },
  { name: "Register Pharmacy", icon: Pill, path: "/admin/register_pharmacy" },
  { name: "Register Radiology", icon: FileText, path: "/admin/register_radiology" },
  { name: "Patient Registrations", icon: ClipboardList, path: "/admin/patient_list" },
  { name: "Leave Details", icon: UserPlus, path: "/admin/leave_request" },
  { name: "Stock Details", icon: Warehouse, path: "/admin/stock_details" },
  { name: "Discharge Summary", icon: FileText, path: "/admin/discharge_summary" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* 🧭 Sidebar */}
      <aside
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-blue-900 text-white flex flex-col transition-all duration-300 shadow-lg`}
      >
        <div className="flex items-center justify-between px-4 py-5 border-b border-blue-700">
          <h1
            className={`text-lg font-bold transition-all ${
              collapsed ? "opacity-0 w-0" : "opacity-100"
            }`}
          >
            🏥 MaxCare Admin
          </h1>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-blue-200 hover:text-white"
          >
            {collapsed ? "»" : "«"}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto mt-2">
          {menuItems.map(({ name, icon: Icon, path }) => (
            <button
              key={name}
              onClick={() => router.push(path)}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium hover:bg-blue-800 transition-colors ${
                pathname === path ? "bg-blue-700 text-white" : "text-blue-200"
              }`}
            >
              <Icon size={18} />
              {!collapsed && <span>{name}</span>}
            </button>
          ))}
        </nav>

        <div className="border-t border-blue-800 px-4 py-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-3 w-full px-2 text-sm text-red-300 hover:text-red-100"
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* 📋 Main Content */}
      <div className="flex-1 flex flex-col">
        {/* 🔹 Top Navbar */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-blue-900">Admin Dashboard</h2>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span>👩‍💼 Admin</span>
          </div>
        </header>

        {/* 🌟 Page Content */}
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">{children}</main>

        {/* ⚙️ Footer */}
        <footer className="text-center text-gray-500 py-3 border-t bg-white">
          © 2025 MaxCare Hospital | Admin Panel
        </footer>
      </div>
    </div>
  );
}
