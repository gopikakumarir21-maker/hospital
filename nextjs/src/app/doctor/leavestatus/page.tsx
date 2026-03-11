"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Leave {
  _id: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: string;
  createdAt: string;
}

export default function DoctorLeaveStatus() {
  const router = useRouter();
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loginId = localStorage.getItem("loginId");
    const role = localStorage.getItem("userRole");

    if (role !== "doctor" || !loginId) {
      router.push("/login");
      return;
    }

    const fetchLeaves = async () => {
      try {
        const res = await fetch(`/api/leaveapply/view/${loginId}`);
        const data = await res.json();
        if (res.ok) setLeaves(data);
        else setError(data.message || "Failed to fetch leave requests");
      } catch (err) {
        console.error("Error fetching leaves:", err);
        setError("Error fetching leaves");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, [router]);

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
              onClick={() => router.push("/doctor/leaveapply")}
              className="text-teal-700 hover:text-teal-500 transition"
            >
              Apply Leave
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Main Content ===== */}
      <main className="flex-grow pt-24 pb-10 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 border border-teal-100">
   

          {loading ? (
            <p className="text-gray-600 text-center">Loading...</p>
          ) : error ? (
            <p className="text-red-600 text-center">{error}</p>
          ) : leaves.length === 0 ? (
            <p className="text-gray-600 text-center">
              No leave requests found.
            </p>
          ) : (
            <div className="space-y-4">
              {leaves.map((leave) => (
                <div
                  key={leave._id}
                  className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                    <p>
                      <span className="font-semibold text-teal-600">From:</span>{" "}
                      {new Date(leave.fromDate).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-semibold text-teal-600">To:</span>{" "}
                      {new Date(leave.toDate).toLocaleDateString()}
                    </p>
                    <p className="md:col-span-2">
                      <span className="font-semibold text-teal-600">
                        Reason:
                      </span>{" "}
                      {leave.reason}
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <span
                      className={`px-4 py-1 text-sm font-medium rounded-full ${
                        leave.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : leave.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {leave.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-center mt-8">
            <button
              onClick={() => router.push("/doctor/home")}
              className="px-5 py-2 rounded-md border border-gray-300 hover:bg-gray-100 transition font-medium"
            >
              ← Back to Home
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
