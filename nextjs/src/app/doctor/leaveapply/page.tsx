"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DoctorLeaveApply() {
  const router = useRouter();
  const [doctor, setDoctor] = useState<any>(null);
  const [leaveForm, setLeaveForm] = useState({
    fromDate: "",
    toDate: "",
    reason: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const loginId = localStorage.getItem("loginId");
    if (role !== "doctor" || !loginId) {
      router.push("/login");
      return;
    }

    fetch(`/api/doctor/profile/${loginId}`)
      .then((res) => res.json())
      .then((data) => setDoctor(data))
      .catch((err) => console.error("Error fetching doctor:", err));
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setLeaveForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const loginId = localStorage.getItem("loginId");
    if (!leaveForm.fromDate || !leaveForm.toDate || !leaveForm.reason) {
      setMessage("⚠️ Please fill all fields!");
      return;
    }

    const res = await fetch(`/api/leaveapply/leave/${loginId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leaveForm),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Leave applied successfully!");
      setLeaveForm({ fromDate: "", toDate: "", reason: "" });
    } else {
      setMessage("❌ Failed to apply leave.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-teal-100 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1
            onClick={() => router.push("/doctor/home")}
            className="text-xl font-bold text-teal-700 cursor-pointer"
          >
            Aurea Care
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/doctor/home")}
              className="text-teal-700 hover:text-teal-500 transition"
            >
              Home
            </button>
            <button
              onClick={() => router.push("/doctor/leavestatus")}
              className="text-teal-700 hover:text-teal-500 transition"
            >
              My Leave Status
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Main Content ===== */}
      <main className="flex-grow flex flex-col justify-center items-center pt-24 pb-10 px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 border border-teal-100">
          <h2 className="text-2xl font-bold text-teal-700 text-center mb-6">
            🗓️ Apply for Leave
          </h2>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                From Date
              </label>
              <input
                type="date"
                name="fromDate"
                value={leaveForm.fromDate}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                To Date
              </label>
              <input
                type="date"
                name="toDate"
                value={leaveForm.toDate}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason
              </label>
              <textarea
                name="reason"
                value={leaveForm.reason}
                onChange={handleChange}
                rows={3}
                placeholder="Enter your reason for leave"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-400 outline-none"
              />
            </div>
          </div>

          {message && (
            <p
              className={`text-sm mt-4 text-center ${
                message.startsWith("✅")
                  ? "text-green-600"
                  : message.startsWith("⚠️")
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          <div className="flex justify-between mt-8 gap-3">
            <button
              onClick={() => router.push("/doctor/home")}
              className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 transition"
            >
              ← Back
            </button>

            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-5 py-2 rounded-md shadow-md hover:scale-[1.02] transition"
            >
              Apply Leave
            </button>
          </div>
        </div>
      </main>

      {/* ===== Footer ===== */}
      <footer className="bg-teal-900/90 text-white text-center py-4 text-sm">
        © {new Date().getFullYear()} Aurea Care | Doctor Portal
      </footer>
    </div>
  );
}
