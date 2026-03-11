"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

// ✅ Define backend URL
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000";

interface RadiologyRequest {
  _id: string;
  patientId: { name: string; age: number; gender: string };
  doctorId: { name: string; specialisation: string };
  radiologyTests: string[];
  resultFile?: string;
}

export default function ViewRadiologyReport() {
  const { id } = useParams();
  const router = useRouter();

  const [request, setRequest] = useState<RadiologyRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API}/api/doctornote/radiology/requests/${id}`);
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Failed to fetch report");
        setRequest(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <p className="text-emerald-700 text-lg font-medium animate-pulse">
          Loading report...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <p className="text-red-600 text-lg font-semibold">{error}</p>
      </div>
    );

  if (!request)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <p className="text-gray-700 text-lg">No report found.</p>
      </div>
    );

  const fileUrl = `${API}${request.resultFile}`;
  const isImage = /\.(jpg|jpeg|png|gif)$/i.test(fileUrl);
  const isPDF = /\.pdf$/i.test(fileUrl);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-emerald-100 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/radiology-icon.png" alt="Logo" className="w-10 h-10" />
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
              className="text-emerald-700 hover:text-emerald-500 font-medium transition"
            >
              Requests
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

      {/* ===== Report Section ===== */}
      <main className="flex flex-col items-center justify-center flex-grow px-6 pt-28 pb-10">
        <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-4xl border border-emerald-100">
          <h2 className="text-3xl font-bold text-emerald-800 mb-6 text-center">
            🩻 Radiology Report Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div className="space-y-2">
              <p>
                <span className="font-semibold text-emerald-700">Patient:</span>{" "}
                {request.patientId?.name}
              </p>
              <p>
                <span className="font-semibold text-emerald-700">
                  Age / Gender:
                </span>{" "}
                {request.patientId?.age} / {request.patientId?.gender}
              </p>
              <p>
                <span className="font-semibold text-emerald-700">Doctor:</span>{" "}
                {request.doctorId?.name}
              </p>
              <p>
                <span className="font-semibold text-emerald-700">
                  Specialisation:
                </span>{" "}
                {request.doctorId?.specialisation}
              </p>
              <p>
                <span className="font-semibold text-emerald-700">Tests:</span>{" "}
                {request.radiologyTests?.join(", ")}
              </p>
            </div>

            <div className="flex flex-col justify-center items-center">
              {request.resultFile ? (
                <p className="text-green-700 font-semibold text-lg">
                  ✅ Report Uploaded Successfully
                </p>
              ) : (
                <p className="text-yellow-600 font-semibold text-lg">
                  ⏳ Report Pending
                </p>
              )}
            </div>
          </div>

          {/* ===== Report Preview ===== */}
          {request.resultFile && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-emerald-700 mb-4">
                Report Preview
              </h3>

              {isImage && (
                <img
                  src={fileUrl}
                  alt="Radiology Report"
                  className="w-full rounded-xl shadow-md border border-emerald-100"
                />
              )}

              {isPDF && (
                <iframe
                  src={fileUrl}
                  className="w-full h-[600px] border rounded-xl shadow-md"
                ></iframe>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ===== Footer ===== */}
      <footer className="bg-emerald-900/90 text-white py-6 text-center text-sm mt-auto">
        © {new Date().getFullYear()} Aurea Care | Radiology Department
      </footer>
    </div>
  );
}
