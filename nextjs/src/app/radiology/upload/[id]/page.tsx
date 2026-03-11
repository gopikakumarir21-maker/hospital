"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function RadiologyUploadPage() {
  const { id } = useParams();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000";

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("reportFile", file);

    try {
      const res = await fetch(`${API}/api/doctornote/radiology/upload/${id}`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Upload failed: ${text}`);
      }

      setMessage("✅ Report uploaded successfully!");
      setTimeout(() => router.push("/radiology/requestscanning"), 1500);
    } catch (err: any) {
      console.error(err);
      setMessage(err.message || "❌ Upload failed.");
    }
  };

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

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

      {/* ===== Upload Section ===== */}
      <main className="flex flex-col items-center justify-center flex-grow px-6 pt-28 pb-10">
        <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-lg text-center border border-emerald-100">
          <h2 className="text-3xl font-bold text-emerald-800 mb-6">
            🩻 Upload Radiology Report
          </h2>
          <p className="text-gray-600 mb-6">
            Please upload the scan report (PDF or image file).
          </p>

          <div className="border-2 border-dashed border-emerald-300 rounded-xl p-6 bg-emerald-50 hover:bg-emerald-100 transition">
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-700 cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-gradient-to-r file:from-emerald-500 file:to-green-600 file:text-white hover:file:from-emerald-600 hover:file:to-green-700"
            />
          </div>

          <button
            onClick={handleUpload}
            className="mt-8 w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-full font-medium hover:scale-[1.03] shadow-md transition-transform"
          >
            Upload Report
          </button>

          {message && (
            <p
              className={`mt-4 text-sm font-medium ${
                message.includes("✅")
                  ? "text-green-700"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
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
