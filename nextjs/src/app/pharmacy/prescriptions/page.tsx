"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Prescription {
  _id: string;
  note: string;
  actions: string[];
  pharmacyItems: string[];
  createdAt: string;
  patientId: {
    name: string;
    age: number;
    gender: string;
    contact: string;
    address?: string;
  };
  doctorId: {
    name: string;
    specialisation: string;
    contact: string;
  };
  isDispensed?: boolean;
  dispensedReport?: ReportData | null;
}

interface Medicine {
  name: string;
  morning: boolean;
  noon: boolean;
  night: boolean;
  beforeFood: boolean;
  afterFood: boolean;
  quantity: number;
  price: number;
}

interface ReportData {
  prescriptionId: string;
  medicines: Medicine[];
  totalAmount: number;
  dispensedAt: string;
}

export default function PharmacyPrescriptions() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [message, setMessage] = useState("");

  // ✅ Load prescriptions
  useEffect(() => {
    const fetchPrescriptions = async () => {
      const res = await fetch("/api/prescriptions/prescriptions");
      const data = await res.json();
      setPrescriptions(data);
    };
    fetchPrescriptions();
  }, []);

  const handleToggleDispense = (p: Prescription) => {
    setMessage("");
    if (selectedId === p._id) {
      setSelectedId(null);
    } else {
      setSelectedId(p._id);
      if (!p.isDispensed) {
        setMedicines(
          p.pharmacyItems.map((m) => ({
            name: m,
            morning: false,
            noon: false,
            night: false,
            beforeFood: false,
            afterFood: false,
            quantity: 1,
            price: 0,
          }))
        );
      }
    }
  };

  const handleChange = (i: number, field: string, value: any) => {
    const updated = [...medicines];
    (updated[i] as any)[field] = value;
    setMedicines(updated);
  };

  const handleSave = async (p: Prescription) => {
    const res = await fetch("/api/prescriptions/dispense", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prescriptionId: p._id,
        doctorId: p.doctorId,
        patientId: p.patientId,
        medicines,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Dispense saved successfully!");
      setPrescriptions((prev) =>
        prev.map((item) =>
          item._id === p._id
            ? {
                ...item,
                isDispensed: true,
                dispensedReport: {
                  prescriptionId: p._id,
                  medicines,
                  totalAmount: medicines.reduce(
                    (sum, m) => sum + (m.price || 0) * (m.quantity || 1),
                    0
                  ),
                  dispensedAt: new Date().toISOString(),
                },
              }
            : item
        )
      );
    } else {
      setMessage("❌ Error saving data");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col">
      {/* ===== Navbar ===== */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-emerald-200 shadow-sm fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-emerald-700 flex items-center gap-2">
            💊 AureaCare Pharmacy
          </h1>
         <div className="flex justify-center gap-4 mb-8">
  <button
    onClick={() => (window.location.href = "/pharmacy/home")}
    className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-2 rounded-full shadow-md hover:scale-[1.05] transition-all duration-300"
  >
    🏠 Home
  </button>

  <button
    onClick={() => {
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/login";
    }}
    className="bg-gradient-to-r from-rose-500 to-red-600 text-white px-6 py-2 rounded-full shadow-md hover:scale-[1.05] transition-all duration-300"
  >
    🚪 Logout
  </button>
</div>
        </div>
      </nav>

      {/* ===== Content ===== */}
      <div className="pt-24 pb-16 px-4 sm:px-8 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
          Pharmacy Prescription Dashboard
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {prescriptions.map((p) => (
            <motion.div
              key={p._id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl shadow-md border border-emerald-100 p-5 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-emerald-700">
                  {p.patientId.name}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    p.isDispensed
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {p.isDispensed ? "Dispensed" : "Pending"}
                </span>
              </div>

              <p className="text-sm text-gray-500">
                Age: {p.patientId.age} | {p.patientId.gender}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Doctor:</strong> {p.doctorId.name} (
                {p.doctorId.specialisation})
              </p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Medicines:</strong> {p.pharmacyItems.join(", ")}
              </p>
              <p className="text-sm text-gray-500 mt-1 italic">
                Note: {p.note}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(p.createdAt).toLocaleString()}
              </p>

              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => handleToggleDispense(p)}
                  className={`px-4 py-2 text-sm rounded-full font-medium transition ${
                    selectedId === p._id
                      ? "bg-red-500 text-white"
                      : p.isDispensed
                      ? "bg-green-600 text-white"
                      : "bg-emerald-600 text-white"
                  } hover:scale-[1.03]`}
                >
                  {selectedId === p._id
                    ? "X"
                    : p.isDispensed
                    ? "View Report"
                    : "Mark as Dispensed"}
                </button>
              </div>

              {/* ===== Expand Section ===== */}
              <AnimatePresence>
                {selectedId === p._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-5 bg-emerald-50 rounded-xl p-4 border border-emerald-200"
                  >
                    {p.isDispensed && p.dispensedReport ? (
                      <>
                        <h4 className="text-lg font-semibold text-emerald-700 mb-3">
                          🧾 Dispense Report
                        </h4>
                        <table className="w-full text-sm border border-emerald-100 rounded-md">
                          <thead className="bg-emerald-100 text-emerald-700">
                            <tr>
                              <th className="p-1 border">Medicine</th>
                              <th>Morning</th>
                              <th>Noon</th>
                              <th>Night</th>
                              <th>B.Food</th>
                              <th>A.Food</th>
                              <th>Qty</th>
                              <th>Price</th>
                            </tr>
                          </thead>
                          <tbody>
                            {p.dispensedReport.medicines.map((m, i) => (
                              <tr
                                key={i}
                                className="text-center border-b border-emerald-100"
                              >
                                <td className="p-1 border">{m.name}</td>
                                <td>{m.morning ? "✔" : ""}</td>
                                <td>{m.noon ? "✔" : ""}</td>
                                <td>{m.night ? "✔" : ""}</td>
                                <td>{m.beforeFood ? "✔" : ""}</td>
                                <td>{m.afterFood ? "✔" : ""}</td>
                                <td>{m.quantity}</td>
                                <td>₹{m.price}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div className="text-right font-semibold text-emerald-800 mt-2">
                          Total: ₹{p.dispensedReport.totalAmount}
                        </div>
                      </>
                    ) : (
                      <>
                        {medicines.map((m, i) => (
                          <div
                            key={i}
                            className="bg-white rounded-lg p-3 shadow-sm mb-3 border border-emerald-100"
                          >
                            <h5 className="font-semibold text-emerald-700 mb-2">
                              {m.name}
                            </h5>
                            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                              {[
                                "morning",
                                "noon",
                                "night",
                                "beforeFood",
                                "afterFood",
                              ].map((field) => (
                                <label key={field}>
                                  <input
                                    type="checkbox"
                                    checked={(m as any)[field]}
                                    onChange={(e) =>
                                      handleChange(
                                        i,
                                        field,
                                        e.target.checked
                                      )
                                    }
                                  />{" "}
                                  {field.replace(/([A-Z])/g, " $1")}
                                </label>
                              ))}
                            </div>
                            <div className="flex gap-4 mt-3 text-sm">
                              <label>
                                Qty:{" "}
                                <input
                                  type="number"
                                  value={m.quantity}
                                  onChange={(e) =>
                                    handleChange(
                                      i,
                                      "quantity",
                                      Number(e.target.value)
                                    )
                                  }
                                  className="border rounded-md p-1 w-16 text-center border-emerald-300"
                                />
                              </label>
                              <label>
                                Price: ₹{" "}
                                <input
                                  type="number"
                                  value={m.price}
                                  onChange={(e) =>
                                    handleChange(
                                      i,
                                      "price",
                                      Number(e.target.value)
                                    )
                                  }
                                  className="border rounded-md p-1 w-20 text-center border-emerald-300"
                                />
                              </label>
                            </div>
                          </div>
                        ))}

                        <div className="text-center">
                          <button
                            onClick={() => handleSave(p)}
                            className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:scale-[1.03] transition"
                          >
                            💾 Save & View Report
                          </button>
                          {message && (
                            <p className="text-emerald-700 mt-2">{message}</p>
                          )}
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== Footer ===== */}
      <footer className="bg-emerald-900/90 text-white py-6 text-center text-sm mt-auto">
        © {new Date().getFullYear()} AureaCare | Pharmacy Portal
      </footer>
    </div>
  );
}
