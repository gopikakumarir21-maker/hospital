"use client";
import { useEffect, useState } from "react";

interface DischargeSummary {
  _id: string;
  hospital: string;
  patient: string;
  doctor: string;
  specialisation: string;
  pharmacy: any[];
  lab: any[];
  radiology: any[];
  payments: {
    pharmacyTotal: number;
    consultationFee: number;
    serviceCharge: number;
    labCharge: number;
    radiologyCharge: number;
    total: number;
  };
  createdAt: string;
  paymentStatus?: string;
}

export default function DischargeSummaryAdmin() {
  const [dischargeSummaries, setDischargeSummaries] = useState<DischargeSummary[]>([]);
  const [selectedSummary, setSelectedSummary] = useState<DischargeSummary | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role !== "admin") {
      window.location.href = "/login";
      return;
    }
    fetchDischargeSummaries();
  }, []);

  const fetchDischargeSummaries = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/doctornote/discharge-summaries");
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setDischargeSummaries(Array.isArray(data) ? data : data.data || []);
    } catch (err: any) {
      setError(err.message);
      setDischargeSummaries([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewSummary = (summary: DischargeSummary) => {
    setSelectedSummary(summary);
    setShowSummaryModal(true);
  };

  const handleDeleteSummary = async (id: string) => {
    if (!confirm("Delete this discharge summary?")) return;
    await fetch(`/api/doctornote/discharge-summaries/${id}`, { method: "DELETE" });
    fetchDischargeSummaries();
  };

  const handleRequestPayment = async (summary: DischargeSummary) => {
    if (!confirm(`Request payment of ₹${summary.payments.total}?`)) return;
    await fetch(`/api/doctornote/discharge-summaries/${summary._id}/request-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientName: summary.patient,
        amount: summary.payments.total,
        doctor: summary.doctor,
      }),
    });
    alert("✅ Payment request sent!");
    setDischargeSummaries(prev =>
      prev.map(s => s._id === summary._id ? { ...s, paymentStatus: "requested" } : s)
    );
  };

  const getPaymentStatusBadge = (s: DischargeSummary) => {
    if (s.paymentStatus === "requested")
      return <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full">Requested</span>;
    if (s.paymentStatus === "paid")
      return <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">Paid</span>;
    return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">Pending</span>;
  };

  if (loading)
    return <div className="flex justify-center items-center min-h-screen text-blue-700 font-medium text-lg">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-800 mb-4">🧾 Discharge Summaries</h1>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md mb-4">
          {error} <button onClick={fetchDischargeSummaries} className="text-blue-600 underline ml-2">Retry</button>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <table className="w-full text-sm">
          <thead className="bg-blue-50 text-blue-800">
            <tr>
              <th className="text-left p-3">Patient</th>
              <th className="text-left p-3">Doctor</th>
              <th className="text-left p-3">Specialisation</th>
              <th className="text-right p-3">Total (₹)</th>
              <th className="text-center p-3">Payment</th>
              <th className="text-center p-3">Date</th>
              <th className="text-center p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dischargeSummaries.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-gray-500 p-4">
                  No discharge summaries yet.
                </td>
              </tr>
            ) : (
              dischargeSummaries.map((s) => (
                <tr key={s._id} className="border-t hover:bg-blue-50">
                  <td className="p-3">{s.patient}</td>
                  <td className="p-3">{s.doctor}</td>
                  <td className="p-3">{s.specialisation}</td>
                  <td className="p-3 text-right font-semibold">{s.payments.total}</td>
                  <td className="p-3 text-center">{getPaymentStatusBadge(s)}</td>
                  <td className="p-3 text-center">{new Date(s.createdAt).toLocaleDateString()}</td>
                  <td className="p-3 text-center space-x-2">
                    <button
                      onClick={() => handleViewSummary(s)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleRequestPayment(s)}
                      disabled={s.paymentStatus === "requested" || s.paymentStatus === "paid"}
                      className={`${
                        s.paymentStatus === "requested" || s.paymentStatus === "paid"
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-green-600 hover:text-green-800"
                      } font-medium`}
                    >
                      Request
                    </button>
                    <button
                      onClick={() => handleDeleteSummary(s._id)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Modal */}
      {showSummaryModal && selectedSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white w-[750px] max-h-[90vh] overflow-y-auto rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-700 text-center mb-4">
              🏥 {selectedSummary.hospital} - Summary
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
              <div>
                <p><strong>Patient:</strong> {selectedSummary.patient}</p>
                <p><strong>Doctor:</strong> {selectedSummary.doctor}</p>
                <p><strong>Specialisation:</strong> {selectedSummary.specialisation}</p>
              </div>
              <div>
                <p><strong>Date:</strong> {new Date(selectedSummary.createdAt).toLocaleDateString()}</p>
                <p><strong>Status:</strong> {getPaymentStatusBadge(selectedSummary)}</p>
              </div>
            </div>

            <hr className="my-3" />

            <h3 className="text-lg font-semibold text-blue-700 mb-2">Payment Breakdown</h3>
            <table className="w-full text-sm border">
              <tbody>
                <tr><td className="border p-2">Consultation Fee</td><td className="border p-2 text-right">₹{selectedSummary.payments.consultationFee}</td></tr>
                <tr><td className="border p-2">Service Charge</td><td className="border p-2 text-right">₹{selectedSummary.payments.serviceCharge}</td></tr>
                <tr><td className="border p-2">Lab Tests</td><td className="border p-2 text-right">₹{selectedSummary.payments.labCharge}</td></tr>
                <tr><td className="border p-2">Radiology Tests</td><td className="border p-2 text-right">₹{selectedSummary.payments.radiologyCharge}</td></tr>
                <tr><td className="border p-2">Pharmacy Total</td><td className="border p-2 text-right">₹{selectedSummary.payments.pharmacyTotal}</td></tr>
                <tr className="font-bold bg-blue-50"><td className="border p-2">Total</td><td className="border p-2 text-right">₹{selectedSummary.payments.total}</td></tr>
              </tbody>
            </table>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => handleRequestPayment(selectedSummary)}
                disabled={selectedSummary.paymentStatus === "requested" || selectedSummary.paymentStatus === "paid"}
                className={`px-4 py-2 rounded-md text-white ${
                  selectedSummary.paymentStatus === "requested" || selectedSummary.paymentStatus === "paid"
                    ? "bg-gray-400"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                Request Payment
              </button>
              <button
                onClick={() => setShowSummaryModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
