"use client";
import { useEffect, useState } from "react";

interface Medicine {
  _id: string;
  name: string;
  quantity: number;
  requestedQuantity: number;
  status: string;
  pharmacyId: string;
}

export default function StockDetails() {
  const [requests, setRequests] = useState<Medicine[]>([]);
  const [message, setMessage] = useState("");

  // ✅ Fetch pending medicine requests
  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/pharmacy/stock/requests/all");
      const data = await res.json();
      if (res.ok) setRequests(data);
    } catch (err) {
      console.error("Error fetching stock requests:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // ✅ Approve or reject stock requests
  const handleAction = async (id: string, action: "approve" | "reject") => {
    try {
      const res = await fetch(`/api/pharmacy/stock/${action}/${id}`, {
        method: "PUT",
      });
      const data = await res.json();

      if (res.ok) {
        setMessage(
          action === "approve"
            ? "✅ Stock request approved successfully!"
            : "❌ Stock request rejected successfully!"
        );
        fetchRequests();
      } else {
        setMessage("⚠️ Failed to update stock request.");
      }
    } catch (err) {
      console.error("Error updating stock request:", err);
      setMessage("⚠️ Server error while updating stock request.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-800 mb-4">
          Pharmacy Stock Requests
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

        <div className="bg-white shadow-md rounded-lg overflow-hidden p-6">
          {requests.length === 0 ? (
            <p className="text-gray-600 text-center">
              No stock requests found.
            </p>
          ) : (
            <table className="w-full text-sm border border-gray-200 rounded-md overflow-hidden">
              <thead className="bg-blue-50 text-blue-800">
                <tr>
                  <th className="p-3 text-left">Medicine Name</th>
                  <th className="p-3 text-left">Available Qty</th>
                  <th className="p-3 text-left">Requested Qty</th>
                  <th className="p-3 text-left">Pharmacy</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr
                    key={req._id}
                    className="border-t hover:bg-blue-50 transition"
                  >
                    <td className="p-3 font-medium">{req.name}</td>
                    <td className="p-3">{req.quantity}</td>
                    <td className="p-3">{req.requestedQuantity}</td>
                    <td className="p-3">{req.pharmacyId || "N/A"}</td>
                    <td
                      className={`p-3 font-semibold ${
                        req.status === "Approved"
                          ? "text-green-600"
                          : req.status === "Rejected"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {req.status}
                    </td>
                    <td className="p-3 text-center">
                      {req.status === "Pending" ? (
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleAction(req._id, "approve")}
                            className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleAction(req._id, "reject")}
                            className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-500">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
