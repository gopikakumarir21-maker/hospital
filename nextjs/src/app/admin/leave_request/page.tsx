"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Leave {
  _id: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: string;
  doctorId: {
    name: string;
    email: string;
    contact: string;
  };
}

export default function AdminLeaveRequests() {
  const router = useRouter();
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [message, setMessage] = useState("");

  const fetchLeaves = async () => {
    try {
      const res = await fetch("/api/leaveapply/all");
      const data = await res.json();
      if (res.ok) setLeaves(data);
    } catch (err) {
      console.error("Error fetching leave requests:", err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleAction = async (id: string, action: "approve" | "reject") => {
    try {
      const res = await fetch(`/api/leaveapply/${action}/${id}`, {
        method: "PUT",
      });
      const data = await res.json();

      if (res.ok) {
        setMessage(
          action === "approve"
            ? "✅ Leave approved successfully!"
            : "❌ Leave rejected successfully!"
        );
        fetchLeaves();
      } else {
        setMessage("⚠️ Failed to update leave status.");
      }
    } catch (err) {
      console.error("Error updating leave:", err);
      setMessage("⚠️ Server error while updating leave status.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-800 mb-4">
          Doctor Leave Requests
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
          {leaves.length === 0 ? (
            <p className="text-gray-600 text-center">
              No leave requests found.
            </p>
          ) : (
            <table className="w-full text-sm border border-gray-200 rounded-md overflow-hidden">
              <thead className="bg-blue-50 text-blue-800">
                <tr>
                  <th className="p-3 text-left">Doctor Name</th>
                  <th className="p-3 text-left">From</th>
                  <th className="p-3 text-left">To</th>
                  <th className="p-3 text-left">Reason</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((leave) => (
                  <tr
                    key={leave._id}
                    className="border-t hover:bg-blue-50 transition"
                  >
                    <td className="p-3 font-medium">
                      {leave.doctorId?.name || "N/A"}
                    </td>
                    <td className="p-3">{leave.fromDate}</td>
                    <td className="p-3">{leave.toDate}</td>
                    <td className="p-3">{leave.reason}</td>
                    <td
                      className={`p-3 font-semibold ${
                        leave.status === "Approved"
                          ? "text-green-600"
                          : leave.status === "Rejected"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {leave.status}
                    </td>
                    <td className="p-3 text-center">
                      {leave.status === "Pending" ? (
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleAction(leave._id, "approve")}
                            className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleAction(leave._id, "reject")}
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
