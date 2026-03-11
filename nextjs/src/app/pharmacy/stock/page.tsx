"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface Medicine {
  _id?: string;
  name: string;
  quantity: number;
  requestedQuantity?: number;
  status?: string;
}

export default function PharmacyStock() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [newMedicine, setNewMedicine] = useState({ name: "", quantity: 0 });
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const loginId = localStorage.getItem("loginId");
    const role = localStorage.getItem("userRole");

    if (!loginId || role !== "pharmacy") {
      router.push("/login");
      return;
    }

    const fetchStock = async () => {
      try {
        const res = await fetch(`/api/pharmacy/stock/${loginId}`);
        const data = await res.json();
        if (res.ok) setMedicines(data);
        else setMessage(data.message || "Failed to load stock");
      } catch (err) {
        console.error("Stock fetch error:", err);
        setMessage("❌ Failed to load stock");
      }
    };

    fetchStock();
  }, [router]);

  const handleAddMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    const loginId = localStorage.getItem("loginId");

    try {
      const res = await fetch(`/api/pharmacy/stock/${loginId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMedicine),
      });

      const data = await res.json();
      if (res.ok) {
        setMedicines([...medicines, data]);
        setNewMedicine({ name: "", quantity: 0 });
        setMessage("✅ Medicine added successfully!");
      } else setMessage(data.message);
    } catch (err) {
      console.error("Add error:", err);
      setMessage("❌ Failed to add medicine");
    }
  };

  const handleRequestStock = async (id: string) => {
    const quantity = prompt("Enter quantity to request:");
    if (!quantity || isNaN(Number(quantity))) return;

    try {
      const res = await fetch(`/api/pharmacy/stock/request/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestedQuantity: Number(quantity) }),
      });

      const data = await res.json();
      if (res.ok) {
        setMedicines((prev) =>
          prev.map((m) =>
            m._id === id ? { ...m, status: "Pending", requestedQuantity: Number(quantity) } : m
          )
        );
        setMessage("📦 Stock request sent for admin approval!");
      } else setMessage(data.message);
    } catch (err) {
      console.error("Request stock error:", err);
      setMessage("❌ Failed to send stock request");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-green-100 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
          💊 Pharmacy Stock Management
        </h1>
        {message && (
          <p className="text-green-700 mt-2 text-sm font-medium">{message}</p>
        )}
      </motion.div>

      {/* Top Buttons */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => router.push("/pharmacy/home")}
          className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-2 rounded-full shadow-md hover:scale-[1.05] transition-all duration-300"
        >
          🏠 Home
        </button>

        <button
          onClick={() => {
            localStorage.clear();
            sessionStorage.clear();
            router.push("/login");
          }}
          className="bg-gradient-to-r from-rose-500 to-red-600 text-white px-6 py-2 rounded-full shadow-md hover:scale-[1.05] transition-all duration-300"
        >
          🚪 Logout
        </button>
      </div>

      {/* Add Medicine Form */}
      <motion.form
        onSubmit={handleAddMedicine}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-3xl mx-auto bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-10 border border-green-100 flex flex-wrap justify-center gap-4"
      >
        <input
          type="text"
          placeholder="Medicine Name"
          value={newMedicine.name}
          onChange={(e) =>
            setNewMedicine({ ...newMedicine, name: e.target.value })
          }
          className="border border-emerald-300 focus:border-emerald-500 rounded-xl p-3 w-64 shadow-sm outline-none transition"
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={newMedicine.quantity}
          onChange={(e) =>
            setNewMedicine({
              ...newMedicine,
              quantity: Number(e.target.value),
            })
          }
          className="border border-emerald-300 focus:border-emerald-500 rounded-xl p-3 w-32 shadow-sm outline-none transition"
          required
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:scale-105 transition-transform"
        >
          ➕ Add Medicine
        </button>
      </motion.form>

      {/* Stock Table */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="max-w-5xl mx-auto bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl overflow-hidden border border-emerald-100"
      >
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-emerald-100 to-green-200 text-green-900">
            <tr>
              <th className="p-3 text-left">Medicine</th>
              <th className="p-3 text-center">Quantity</th>
              <th className="p-3 text-center">Request Stock</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((med, index) => (
              <motion.tr
                key={med._id || index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b hover:bg-emerald-50 transition-colors"
              >
                <td className="p-3 font-medium text-gray-700">{med.name}</td>
                <td className="p-3 text-center text-gray-600">{med.quantity}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => handleRequestStock(med._id!)}
                    disabled={med.status === "Pending"}
                    className={`px-4 py-1 rounded-full text-sm font-semibold shadow-md transition-all duration-200 ${
                      med.status === "Pending"
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-yellow-400 to-amber-500 text-white hover:scale-105"
                    }`}
                  >
                    Request
                  </button>
                </td>
                <td
                  className={`p-3 text-center font-semibold ${
                    med.status === "Pending"
                      ? "text-orange-600"
                      : med.status === "Approved"
                      ? "text-green-600"
                      : "text-gray-700"
                  }`}
                >
                  {med.status || "Available"}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
