"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface Doctor {
  _id: string;
  name: string;
  specialisation: string;
  contact: string;
}

interface Appointment {
  timeSlot: string;
}

export default function AppointmentPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patientId, setPatientId] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const router = useRouter();

  // 15-min slots 9:00–15:00
  const slots = Array.from({ length: 24 }, (_, i) => {
    const hour = 9 + Math.floor(i / 4);
    const minute = (i % 4) * 15;
    const start = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    const end = `${String(hour + (minute + 15 >= 60 ? 1 : 0)).padStart(2, "0")}:${String(
      (minute + 15) % 60
    ).padStart(2, "0")}`;
    return `${start} - ${end}`;
  });

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const loginId = localStorage.getItem("loginId");
    if (role !== "patient" || !loginId) {
      router.push("/login");
      return;
    }
    setPatientId(loginId);
    fetchDoctors();
  }, [router]);

  const fetchDoctors = async () => {
    try {
      const res = await fetch("/api/doctor");
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch doctors");
    }
  };

  const fetchBookedSlots = async (doctorId: string, date: string) => {
    try {
      const res = await fetch(`/api/appointment/${doctorId}/${date}`);
      const data = await res.json();
      setBookedSlots(data.map((a: Appointment) => a.timeSlot));
    } catch (err) {
      console.error(err);
    }
  };

  const handleBook = async (doctorId: string, slot: string) => {
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId,
          patientId,
          appointmentDate: selectedDate,
          timeSlot: slot,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Appointment booked successfully!");
        fetchBookedSlots(doctorId, selectedDate);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error booking appointment");
    }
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

          <button
            onClick={() => router.push("/patient/home")}
            className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-1.5 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            🏠 Home
          </button>
        </div>
      </nav>

      {/* ===== Page Header ===== */}
      <section className="pt-28 text-center pb-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-blue-700 mb-2"
        >
          📅 Book Your Appointment
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-600 max-w-xl mx-auto"
        >
          Choose your preferred doctor, pick a date, and select a convenient slot.
        </motion.p>
      </section>

      {/* ===== Main Content ===== */}
      <AnimatePresence mode="wait">
        {!selectedDoctor ? (
          // === Doctor List ===
          <motion.div
            key="doctor-list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto px-6 pb-16"
          >
            {doctors.length === 0 ? (
              <p className="text-center text-gray-600 mt-10">
                No doctors available at the moment.
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors.map((doc) => (
                  <motion.div
                    key={doc._id}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition cursor-pointer"
                    onClick={() => setSelectedDoctor(doc)}
                  >
                    <h3 className="text-lg font-semibold text-blue-700 mb-1">
                      {doc.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-1">
                      {doc.specialisation}
                    </p>
                    <p className="text-gray-500 text-xs mb-3">{doc.contact}</p>
                    <button className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-1 rounded-lg text-sm shadow hover:scale-105 transition">
                      View Slots
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          // === Slot Selection ===
          <motion.div
            key="slots"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto px-6 pb-16"
          >
            <button
              className="mb-5 text-sm text-blue-700 hover:underline flex items-center gap-1"
              onClick={() => setSelectedDoctor(null)}
            >
              ← Back to Doctors
            </button>

            <h3 className="text-2xl font-bold text-blue-700 mb-2">
              {selectedDoctor.name}
            </h3>
            <p className="text-gray-600 mb-4">
              {selectedDoctor.specialisation} — {selectedDoctor.contact}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <label className="font-medium text-gray-700">Select Date:</label>
              <input
                type="date"
                className="border border-blue-200 p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  fetchBookedSlots(selectedDoctor._id, e.target.value);
                }}
              />
            </div>

            {selectedDate ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {slots.map((slot) => {
                  const isBooked = bookedSlots.includes(slot);
                  return (
                    <motion.button
                      whileHover={!isBooked ? { scale: 1.05 } : {}}
                      key={slot}
                      onClick={() =>
                        !isBooked && handleBook(selectedDoctor._id, slot)
                      }
                      disabled={isBooked}
                      className={`p-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        isBooked
                          ? "bg-red-400 text-white cursor-not-allowed"
                          : "bg-gradient-to-r from-blue-500 to-teal-400 text-white hover:shadow-lg"
                      }`}
                    >
                      {slot}
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-600 mt-4">
                Please select a date to view available slots.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Footer ===== */}
      <footer className="bg-gradient-to-r from-blue-700 to-teal-600 text-white text-center py-4 text-sm mt-auto shadow-inner">
        © {new Date().getFullYear()} Aurea Care | All Rights Reserved
      </footer>
    </div>
  );
}
