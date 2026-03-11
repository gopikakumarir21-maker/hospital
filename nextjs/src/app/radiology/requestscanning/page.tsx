"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface RadiologyRequest {
  _id: string;
  patientId: { name: string };
  doctorId: { name: string; specialisation: string };
  radiologyTests: string[];
  resultFile?: string;
}

export default function RadiologyRequests() {
  const [requests, setRequests] = useState<RadiologyRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const router = useRouter();

  // Fetch radiology requests
  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/doctornote/radiology/requests");
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch radiology requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <p className="text-emerald-700 text-lg font-medium animate-pulse">
          Loading radiology requests...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-emerald-100 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/radiology/home")}>
            <Image src="/radiology-icon.png" alt="Logo" width={40} height={40} />
            <h1 className="text-lg font-semibold text-emerald-700">
              Aurea Care Radiology
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/radiology/home")}
              className="text-emerald-700 hover:text-emerald-500 font-medium transition"
            >
              Home
            </button>
            <button
              onClick={() => router.push("/radiology/requestscanning")}
              className="text-emerald-700 hover:text-emerald-500 font-medium transition underline underline-offset-4"
            >
              Request Scans
            </button>
            <button
              onClick={logout}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-2 rounded-full hover:shadow-md transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Main Content ===== */}
      <main className="pt-24 pb-16 px-4 flex-grow">
        <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-10 text-center">
          Radiology Scanning Requests
        </h2>

        {message && (
          <p className="text-center text-red-600 mb-4 font-medium">{message}</p>
        )}

        {requests.length === 0 ? (
          <div className="text-center text-gray-600 text-lg bg-white/80 p-10 rounded-3xl shadow-md max-w-3xl mx-auto">
            No radiology requests found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full max-w-6xl mx-auto border-collapse bg-white shadow-xl rounded-2xl overflow-hidden">
              <thead className="bg-emerald-100 text-emerald-800 text-sm uppercase tracking-wide">
                <tr>
                  <th className="p-4 text-left">Patient Name</th>
                  <th className="p-4 text-left">Doctor</th>
                  <th className="p-4 text-left">Specialisation</th>
                  <th className="p-4 text-left">Tests</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req, index) => {
                  const status = req.resultFile ? "Completed" : "Pending";
                  return (
                    <tr
                      key={req._id}
                      className={`border-t text-gray-700 hover:bg-emerald-50 transition ${
                        index % 2 === 0 ? "bg-white" : "bg-emerald-50/30"
                      }`}
                    >
                      <td className="p-4">{req.patientId?.name}</td>
                      <td className="p-4">{req.doctorId?.name}</td>
                      <td className="p-4">{req.doctorId?.specialisation}</td>
                      <td className="p-4">{req.radiologyTests?.join(", ")}</td>
                      <td
                        className={`p-4 text-center font-semibold ${
                          status === "Pending"
                            ? "text-yellow-600"
                            : "text-green-600"
                        }`}
                      >
                        {status}
                      </td>
                      <td className="p-4 text-center">
                        {status === "Pending" ? (
                          <button
                            onClick={() =>
                              router.push(`/radiology/upload/${req._id}`)
                            }
                            className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:scale-[1.03] transition-transform"
                          >
                            Upload Report
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              router.push(`/radiology/view/${req._id}`)
                            }
                            className="text-emerald-700 font-semibold underline hover:text-emerald-900 transition"
                          >
                            View Report
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* ===== Footer ===== */}
      <footer className="bg-emerald-900/90 text-white py-6 text-center text-sm mt-auto">
        © {new Date().getFullYear()} Aurea Care | Radiology Department
      </footer>
    </div>
  );
}
