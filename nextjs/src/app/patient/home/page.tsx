"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function PatientHome() {
  const [patientName, setPatientName] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const loginId = localStorage.getItem("loginId");
    const name = localStorage.getItem("patientName");

    if (role !== "patient" || !loginId) {
      router.push("/login");
      return;
    }

    setPatientName(name || "Patient");
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 via-teal-50 to-blue-200 text-gray-800">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-sm border-b border-blue-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1
            onClick={() => router.push("/patient/home")}
            className="text-xl font-extrabold text-blue-700 cursor-pointer hover:scale-105 transition-transform"
          >
            Aurea Care
          </h1>

          <div className="flex gap-3">
            <button
              onClick={() => router.push("/patient/appoinment")}
              className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-1.5 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Book Appointment
            </button>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-1.5 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="pt-28 pb-14 text-center px-4">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold text-blue-700 mb-3"
        >
          👋 Welcome, {patientName}!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-gray-600 max-w-xl mx-auto"
        >
          Manage your appointments, view reports, and stay connected with your healthcare providers — all in one place.
        </motion.p>
      </section>

      {/* ===== Quick Action Cards ===== */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="pb-20"
      >
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* 📅 Book Appointment */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition"
            onClick={() => router.push("/patient/appoinment")}
          >
            <h4 className="text-xl font-semibold text-blue-700 mb-3">
              📅 Book Appointment
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Schedule a consultation with trusted doctors easily and conveniently.
            </p>
          </motion.div>

          {/* 📄 View Reports */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition"
            onClick={() => router.push("/patient/reports")}
          >
            <h4 className="text-xl font-semibold text-blue-700 mb-3">
              📄 View Reports
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Access and download all your lab and medical reports anytime.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* ===== Info Section ===== */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="bg-white/80 backdrop-blur-md border-t border-blue-100 py-16"
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h3 className="text-2xl font-bold text-blue-700 mb-4">
            🩺 Your Health, Simplified
          </h3>
          <p className="text-gray-600 leading-relaxed">
            We make your healthcare journey smooth and effortless — book, consult, and review reports with just a few clicks.
          </p>
        </div>
      </motion.section>

      {/* ===== Footer ===== */}
      <footer className="bg-gradient-to-r from-blue-700 to-teal-600 text-white text-center py-4 text-sm mt-auto shadow-inner">
        © {new Date().getFullYear()} Aurea Care | All Rights Reserved
      </footer>
    </div>
  );
}
