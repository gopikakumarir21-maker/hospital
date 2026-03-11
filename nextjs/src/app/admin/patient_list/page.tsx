"use client";
import { useState, useEffect } from "react";

export default function AdminPatientList() {
  const [patients, setPatients] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  // 🧾 Fetch all patients
  const fetchPatients = async () => {
    try {
      const res = await fetch("/api/patient");
      const data = await res.json();
      if (res.ok) setPatients(data);
    } catch {
      setMessage("❌ Failed to fetch patients");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ❌ Delete patient
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this patient?")) return;

    try {
      const res = await fetch(`/api/patient/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Patient deleted successfully!");
        fetchPatients();
      } else {
        setMessage(data.message || "❌ Failed to delete patient");
      }
    } catch {
      setMessage("⚠️ Server error while deleting patient");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-800 mb-6">
          👨‍⚕️ Patient List
        </h1>

        {message && (
          <p
            className={`mb-4 text-sm font-medium ${
              message.startsWith("✅")
                ? "text-green-700"
                : message.startsWith("❌")
                ? "text-red-700"
                : "text-yellow-700"
            }`}
          >
            {message}
          </p>
        )}

        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="w-full text-sm border border-gray-200">
            <thead className="bg-blue-50 text-blue-800">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Age</th>
                <th className="p-3 text-left">Gender</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Address</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.length > 0 ? (
                patients.map((p) => (
                  <tr
                    key={p._id}
                    className="border-t hover:bg-blue-50 transition"
                  >
                    <td className="p-3 font-medium">{p.name}</td>
                    <td className="p-3">{p.age}</td>
                    <td className="p-3">{p.gender}</td>
                    <td className="p-3">{p.phone}</td>
                    <td className="p-3">{p.email}</td>
                    <td className="p-3">{p.address}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center p-4 text-gray-500 bg-white"
                  >
                    No patients registered.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
