"use client";
import { useRouter } from "next/navigation";
import {
  UserPlus,
  Stethoscope,
  FlaskConical,
  Pill,
  FileText,
  ClipboardList,
  Warehouse,
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();

  const cards = [
    {
      title: "Register Doctor",
      icon: Stethoscope,
      color: "from-blue-500 to-blue-600",
      route: "/admin/register_doctor",
    },
    {
      title: "Register Lab",
      icon: FlaskConical,
      color: "from-green-500 to-green-600",
      route: "/admin/register_lab",
    },
    {
      title: "Register Pharmacy",
      icon: Pill,
      color: "from-purple-500 to-purple-600",
      route: "/admin/register_pharmacy",
    },
    {
      title: "Register Radiology",
      icon: FileText,
      color: "from-pink-500 to-pink-600",
      route: "/admin/register_radiology",
    },
    {
      title: "Patient Registrations",
      icon: ClipboardList,
      color: "from-teal-500 to-teal-600",
      route: "/admin/patient_list",
    },
    {
      title: "Stock Details",
      icon: Warehouse,
      color: "from-orange-500 to-orange-600",
      route: "/admin/stock_details",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-800 mb-6">Welcome, Admin</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            onClick={() => router.push(card.route)}
            className={`cursor-pointer bg-gradient-to-br ${card.color} text-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform`}
          >
            <div className="flex items-center gap-4">
              <card.icon size={40} />
              <div>
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="text-sm opacity-80">Manage {card.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
