"use client";
import { useEffect, useState } from "react";

interface LabTest {
  _id: string;
  doctorId: { name: string };
  patientId: { name: string };
  tests: string[];
  note?: string;
  status: string;
  resultFile?: string;
}

export default function LabTestRequests() {
  const [requests, setRequests] = useState<LabTest[]>([]);
  const [selected, setSelected] = useState<LabTest | null>(null);
  const [resultText, setResultText] = useState("");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const res = await fetch("/api/labtest");
    const data = await res.json();
    setRequests(Array.isArray(data) ? data : []);
  };

  const handleComplete = async () => {
    if (!selected) return;
    const res = await fetch(`/api/labtest/${selected._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resultFile: resultText }),
    });

    if (res.ok) {
      alert("✅ Report submitted successfully!");
      setSelected(null);
      setResultText("");
      fetchRequests();
    } else {
      alert("❌ Failed to submit result");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* ===== Header ===== */}
      <header className="py-8 text-center">
        <h1 className="text-4xl font-bold text-teal-700 mb-2">
          🧪 Lab Test Requests
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage, process, and complete your assigned diagnostic test requests efficiently.
        </p>
      </header>

      {/* ===== Table Section ===== */}
      <main className="flex-grow flex justify-center pb-16 px-6">
        <div className="bg-white shadow-lg rounded-3xl border border-teal-100 p-8 w-full max-w-6xl">
          {requests.length === 0 ? (
            <p className="text-center text-gray-600 py-12">
              No test requests available.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-teal-100 text-teal-800 uppercase">
                  <tr>
                    <th className="p-3 text-left">Doctor</th>
                    <th className="p-3 text-left">Patient</th>
                    <th className="p-3 text-left">Tests</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r) => (
                    <tr
                      key={r._id}
                      className="hover:bg-teal-50 transition-colors border-b border-gray-100"
                    >
                      <td className="p-3">{r.doctorId?.name}</td>
                      <td className="p-3">{r.patientId?.name}</td>
                      <td className="p-3">{r.tests.join(", ")}</td>
                      <td
                        className={`p-3 font-semibold ${
                          r.status === "Completed"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {r.status}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => setSelected(r)}
                          className="px-4 py-1.5 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* ===== Modal (Result Entry / View) ===== */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-[480px] p-6 border border-teal-100">
            <h2 className="text-xl font-bold text-teal-700 mb-3">
              Test Result – {selected.patientId?.name}
            </h2>
            <p><strong>Doctor:</strong> {selected.doctorId?.name}</p>
            <p><strong>Tests:</strong> {selected.tests.join(", ")}</p>
            <p><strong>Status:</strong> {selected.status}</p>

            {selected.status === "Pending" ? (
              <>
                <textarea
                  value={resultText}
                  onChange={(e) => setResultText(e.target.value)}
                  placeholder="Enter result or observations..."
                  className="w-full border border-gray-300 rounded-md p-2 mt-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  rows={4}
                />
                <div className="flex justify-end mt-4 gap-3">
                  <button
                    onClick={() => setSelected(null)}
                    className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleComplete}
                    className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"
                  >
                    Mark Completed
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mt-3 p-3 bg-gray-50 rounded-md border border-gray-200">
                  <strong>Result:</strong>
                  <p className="mt-1 text-gray-700">{selected.resultFile}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ===== Footer ===== */}
      <footer className="bg-teal-900/90 text-white text-center py-4 text-sm mt-auto">
        © {new Date().getFullYear()} Aurea Care Labs | All Rights Reserved
      </footer>
    </div>
  );
}
