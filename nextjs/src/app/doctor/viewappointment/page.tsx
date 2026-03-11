"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Appointment {
  _id: string;
  appointmentDate: string; // YYYY-MM-DD
  timeSlot: string; // "09:00 - 09:15"
  patientId: {
    _id: string;
    name: string;
    age?: number;
    gender?: string;
    contact?: string;
    address?: string;
  };
  doctorId?: string | { _id?: string; name?: string; specialisation?: string };
  createdAt?: string;
}

interface Report {
  type: string;
  data: any;
}

export default function DoctorAppointments() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedApp, setSelectedApp] = useState<Appointment | null>(null);
  const [note, setNote] = useState("");
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [pharmacyOptions, setPharmacyOptions] = useState<string[]>([]);
  const [labOptions, setLabOptions] = useState<string[]>([]);
  const [radiologyOptions, setRadiologyOptions] = useState<string[]>([]);
  const [selectedPharmacyItems, setSelectedPharmacyItems] = useState<string[]>([]);
  const [selectedLabItems, setSelectedLabItems] = useState<string[]>([]);
  const [selectedRadiologyItems, setSelectedRadiologyItems] = useState<string[]>([]);
  const [showReport, setShowReport] = useState(false);
  const [reportType, setReportType] = useState<"Pharmacy" | "Lab" | "Radiology">("Pharmacy");
  const [reportData, setReportData] = useState<Report | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [summaryData, setSummaryData] = useState<any>(null);
  const [doctorInfo, setDoctorInfo] = useState<{name: string; specialisation: string}>({name: "", specialisation: ""});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loginId = localStorage.getItem("loginId");
    const role = localStorage.getItem("userRole");
    const doctorName = localStorage.getItem("doctorName");
    const doctorSpecialisation = localStorage.getItem("doctorSpecialisation");

    if (role !== "doctor" || !loginId) {
      router.push("/login");
      return;
    }

    setDoctorInfo({
      name: doctorName || "Dr. Geena",
      specialisation: doctorSpecialisation || "Gynacology"
    });

    fetchAppointments(loginId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAppointments = async (loginId: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/appointment/doctor/login/${loginId}`);
      const data = await res.json();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  const specializationOptions = {
    Cardiology: {
      pharmacy: ["Aspirin", "Atorvastatin", "Metoprolol", "Clopidogrel"],
      lab: ["Lipid Profile", "ECG", "Blood Pressure Check"],
      radiology: ["Echocardiogram", "Chest X-ray"],
    },
    Gynacology: {
      pharmacy: ["Folic Acid", "Iron Supplements", "Oral Contraceptive"],
      lab: ["Pregnancy Test", "Hormone Profile"],
      radiology: ["Ultrasound Abdomen", "Pelvic Scan"],
    },
    Neurology: {
      pharmacy: ["Gabapentin", "Carbamazepine", "Levodopa"],
      lab: ["Blood Sugar", "Electrolyte Test"],
      radiology: ["MRI Brain", "CT Head"],
    },
    Orthopedics: {
      pharmacy: ["Calcium Tablets", "Pain Relievers", "Vitamin D"],
      lab: ["Bone Density Test", "Calcium Levels"],
      radiology: ["X-Ray", "MRI Joint"],
    },
    Pediatrics: {
      pharmacy: ["Paracetamol Syrup", "Vitamin Drops", "Antibiotic Syrup"],
      lab: ["CBC", "Thyroid Test"],
      radiology: ["Chest X-ray", "Abdominal Ultrasound"],
    },
  } as const;

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedApp(appointment);
    setNote("");
    setSelectedActions([]);
    setSelectedPharmacyItems([]);
    setSelectedLabItems([]);
    setSelectedRadiologyItems([]);

    const specialization = localStorage.getItem("doctorSpecialisation") || "General";
    const options =
      (specializationOptions as any)[specialization] || {
        pharmacy: ["Paracetamol", "Amoxicillin", "Ibuprofen"],
        lab: ["Blood Test", "Urine Test"],
        radiology: ["X-Ray", "Ultrasound"],
      };

    setPharmacyOptions(options.pharmacy);
    setLabOptions(options.lab);
    setRadiologyOptions(options.radiology);
  };

  const toggleAction = (action: string) => {
    setSelectedActions((prev) =>
      prev.includes(action) ? prev.filter((a) => a !== action) : [...prev, action]
    );
  };

  const handleSend = async () => {
    if (!selectedApp) return;

    const payload = {
      appointmentId: selectedApp._id,
      note,
      actions: selectedActions,
      pharmacyItems: selectedPharmacyItems,
      labItems: selectedLabItems,
      radiologyItems: selectedRadiologyItems,
    };

    try {
      const res = await fetch("/api/doctornote/addnote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("✅ Note & actions sent successfully!");
        setSelectedApp(null);
      } else {
        alert("❌ Failed to send data");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error sending data");
    }
  };

  const fetchReport = async (type: "Pharmacy" | "Lab" | "Radiology") => {
    if (!selectedApp) return;
    setReportType(type);

    try {
      let endpoint = "";
      if (type === "Pharmacy") {
        endpoint = `/api/prescriptions/reports/pharmacy/${selectedApp.patientId._id}`;
      } else if (type === "Lab") {
        endpoint = `/api/labtest/patient/${selectedApp.patientId._id}`;
      } else if (type === "Radiology") {
        endpoint = `/api/doctornote/radiology/reports/${selectedApp.patientId._id}`;
      }

      const res = await fetch(endpoint);
      const data = await res.json();
      setReportData({ type, data });
      setShowReport(true);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch report");
    }
  };

  const getDoctorName = (appointment: Appointment) => {
    if (typeof appointment.doctorId === 'object' && appointment.doctorId?.name) {
      return appointment.doctorId.name;
    }
    return doctorInfo.name;
  };

  const getDoctorSpecialisation = (appointment: Appointment) => {
    if (typeof appointment.doctorId === 'object' && appointment.doctorId?.specialisation) {
      return appointment.doctorId.specialisation;
    }
    return doctorInfo.specialisation;
  };

  const handleDischargeSummary = async () => {
    if (!selectedApp) return;
    try {
      const [pharmacyRes, labRes, radiologyRes] = await Promise.all([
        fetch(`/api/prescriptions/reports/pharmacy/${selectedApp.patientId._id}`),
        fetch(`/api/labtest/patient/${selectedApp.patientId._id}`),
        fetch(`/api/doctornote/radiology/reports/${selectedApp.patientId._id}`),
      ]);

      const pharmacy = await pharmacyRes.json();
      const lab = await labRes.json();
      const radiology = await radiologyRes.json();

      const consultationFee = 200;
      const serviceCharge = 500;
      const labCharge = lab?.length ? 500 : 0;
      const radiologyCharge = radiology?.length ? 1000 : 0;

      const pharmacyTotal = pharmacy?.reduce((acc: number, rep: any) => acc + (rep.totalAmount || 0), 0);
      const total = pharmacyTotal + consultationFee + serviceCharge + labCharge + radiologyCharge;

      const summaryDataLocal = {
        hospital: "Aurea Care",
        patient: selectedApp.patientId.name,
        patientId: selectedApp.patientId._id,
        doctor: getDoctorName(selectedApp),
        specialisation: getDoctorSpecialisation(selectedApp),
        appointmentId: selectedApp._id,
        appointmentDate: selectedApp.appointmentDate,
        pharmacy,
        lab,
        radiology,
        payments: {
          pharmacyTotal,
          consultationFee,
          serviceCharge,
          labCharge,
          radiologyCharge,
          total,
        },
        paymentStatus: "pending",
        createdAt: new Date().toISOString(),
      };

      const saveRes = await fetch('/api/doctornote/save-discharge-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(summaryDataLocal),
      });

      if (saveRes.ok) {
        const savedData = await saveRes.json();
        setSummaryData({
          ...summaryDataLocal,
          _id: savedData.id,
          createdAt: new Date().toISOString()
        });
        setShowSummary(true);
        alert('✅ Discharge summary saved successfully! Patient can now view it in their reports.');
      } else {
        alert('❌ Failed to save discharge summary');
      }
    } catch (err) {
      console.error(err);
      alert("Error generating discharge summary");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-teal-50 to-white p-6">
      {/* Navbar (consistent with Aurea Care) */}
      <header className="max-w-6xl mx-auto flex justify-between items-center py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-semibold">AC</div>
          <div>
            <div className="text-lg font-bold text-teal-700">Aurea Care</div>
            <div className="text-sm text-gray-500">Doctor Portal</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/doctor/home')} className="text-teal-700 font-medium hover:underline">Dashboard</button>
          <button onClick={() => router.push('/doctor/viewappointment')} className="text-teal-700 font-medium hover:underline">Appointments</button>
          <button onClick={() => { localStorage.clear(); router.push('/login'); }} className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-3 py-2 rounded-full">Logout</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto mt-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-teal-700">My Appointments</h1>
            <p className="text-sm text-gray-500">Upcoming patients — click a card to view details & send notes.</p>
          </div>

          <div className="text-sm text-gray-600">
            <div>Dr. {doctorInfo.name}</div>
            <div className="text-gray-400 text-xs">{doctorInfo.specialisation}</div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No patients booked yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {appointments.map((app) => (
              <motion.div
                key={app._id}
                layout
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 cursor-pointer"
                onClick={() => handleViewDetails(app)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold text-teal-700">{app.patientId?.name || "—"}</div>
                    <div className="text-sm text-gray-500">{app.patientId?.gender ? `${app.patientId.gender} • ${app.patientId.age ?? '—'} yrs` : '—'}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">{app.appointmentDate}</div>
                    <div className="text-sm font-medium">{app.timeSlot}</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-gray-600 max-w-xs">{app.patientId?.address ?? ''}</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleViewDetails(app); }}
                      className="px-3 py-1 bg-teal-600 text-white rounded-md text-sm"
                    >
                      View
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); /* quick action: open report directly */ setSelectedApp(app); fetchReport("Pharmacy"); }}
                      className="px-3 py-1 bg-white border border-gray-200 text-sm rounded-md"
                    >
                      Reports
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Slide-up details panel */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 right-0 bottom-0 z-50 flex justify-center"
          >
            <div className="w-full max-w-3xl bg-white rounded-t-2xl shadow-2xl border-t border-gray-200 p-6 max-h-[85vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm text-gray-500">{selectedApp.appointmentDate} • {selectedApp.timeSlot}</div>
                  <h2 className="text-xl font-semibold text-teal-700 mt-1">{selectedApp.patientId?.name}</h2>
                  <div className="text-sm text-gray-500">Age: {selectedApp.patientId?.age ?? '—'}  •  {selectedApp.patientId?.gender ?? '—'}</div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => setSelectedApp(null)} className="px-3 py-1 bg-gray-200 rounded-md">Close</button>
                </div>
              </div>

              <section className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Contact</h3>
                <div className="text-sm text-gray-600">{selectedApp.patientId?.contact ?? '—'}</div>
                {selectedApp.patientId?.address && (<div className="text-sm text-gray-600 mt-1">{selectedApp.patientId.address}</div>)}
              </section>

              <section className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Doctor</h3>
                <div className="text-sm text-gray-600">{getDoctorName(selectedApp)} — {getDoctorSpecialisation(selectedApp)}</div>
              </section>

              <section className="mt-4">
                <label className="block text-sm font-semibold mb-2">Doctor's Note</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full border rounded-md p-2 text-sm"
                  rows={3}
                  placeholder="Write your notes or prescription..."
                />
              </section>

              <section className="mt-4">
                <label className="block text-sm font-semibold mb-2">Actions</label>
                <div className="flex items-center gap-3">
                  {["Pharmacy", "Lab", "Radiology"].map((action) => (
                    <label key={action} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={selectedActions.includes(action)}
                        onChange={() => toggleAction(action)}
                      />
                      <span className="ml-1">{action}</span>
                    </label>
                  ))}
                </div>
              </section>

              {/* Dynamic selection blocks */}
              {selectedActions.includes("Pharmacy") && (
                <section className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Select Medicines</h4>
                  <div className="flex flex-wrap gap-2">
                    {pharmacyOptions.map((item) => (
                      <label key={item} className="flex items-center gap-2 border rounded-md px-2 py-1 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedPharmacyItems.includes(item)}
                          onChange={(e) =>
                            setSelectedPharmacyItems((prev) =>
                              e.target.checked ? [...prev, item] : prev.filter((i) => i !== item)
                            )
                          }
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </section>
              )}

              {selectedActions.includes("Lab") && (
                <section className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Select Lab Tests</h4>
                  <div className="flex flex-wrap gap-2">
                    {labOptions.map((item) => (
                      <label key={item} className="flex items-center gap-2 border rounded-md px-2 py-1 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedLabItems.includes(item)}
                          onChange={(e) =>
                            setSelectedLabItems((prev) =>
                              e.target.checked ? [...prev, item] : prev.filter((i) => i !== item)
                            )
                          }
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </section>
              )}

              {selectedActions.includes("Radiology") && (
                <section className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Select Radiology Scans</h4>
                  <div className="flex flex-wrap gap-2">
                    {radiologyOptions.map((item) => (
                      <label key={item} className="flex items-center gap-2 border rounded-md px-2 py-1 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedRadiologyItems.includes(item)}
                          onChange={(e) =>
                            setSelectedRadiologyItems((prev) =>
                              e.target.checked ? [...prev, item] : prev.filter((i) => i !== item)
                            )
                          }
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </section>
              )}

              {/* Bottom actions */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex gap-2">
                  <button onClick={() => fetchReport("Pharmacy")} className="px-3 py-1 bg-green-600 text-white rounded-md">View Reports</button>
                  <button onClick={handleDischargeSummary} className="px-3 py-1 bg-purple-600 text-white rounded-md">Discharge Summary</button>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setSelectedApp(null)} className="px-4 py-2 bg-gray-200 rounded-md">Close</button>
                  <button onClick={handleSend} className="px-4 py-2 bg-teal-600 text-white rounded-md">Send</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report modal (keeps original display logic) */}
      <AnimatePresence>
        {showReport && selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          >
            <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }} className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-teal-700">Patient Reports – {selectedApp.patientId.name}</h2>
                <div className="flex gap-2">
                  {(["Pharmacy", "Lab", "Radiology"] as const).map((type) => (
                    <button key={type} onClick={() => fetchReport(type)} className={`px-3 py-1 rounded ${reportType === type ? 'bg-teal-600 text-white' : 'bg-gray-100'}`}>{type}</button>
                  ))}
                </div>
              </div>

              {/* report content (same as original, kept) */}
              {reportData && reportData.type === "Pharmacy" ? (
                <div>
                  {Array.isArray(reportData.data) && reportData.data.length > 0 ? (
                    reportData.data.map((rep: any, index: number) => (
                      <div key={rep._id || index} className="mb-5 border border-gray-300 rounded-lg p-4 bg-gray-50 shadow-sm">
                        <h3 className="font-semibold text-teal-700 mb-2">Report #{index + 1}</h3>
                        <p><strong>Doctor:</strong> {rep.doctorId?.name || getDoctorName(selectedApp)}</p>
                        <p><strong>Specialisation:</strong> {rep.doctorId?.specialisation || getDoctorSpecialisation(selectedApp)}</p>
                        <p><strong>Dispensed At:</strong> {new Date(rep.dispensedAt).toLocaleString()}</p>

                        <table className="w-full mt-3 border-collapse border text-sm">
                          <thead className="bg-teal-100">
                            <tr>
                              <th className="border p-2">Medicine</th>
                              <th className="border p-2">Qty</th>
                              <th className="border p-2">Price</th>
                              <th className="border p-2">Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rep.medicines.map((m: any, i: number) => (
                              <tr key={i}>
                                <td className="border p-2">{m.name}</td>
                                <td className="border p-2 text-center">{m.quantity}</td>
                                <td className="border p-2 text-right">₹{m.price}</td>
                                <td className="border p-2 text-right">₹{(m.price || 0) * (m.quantity || 1)}</td>
                              </tr>
                            ))}
                            <tr className="font-semibold bg-teal-50">
                              <td colSpan={3} className="border p-2 text-right">Total</td>
                              <td className="border p-2 text-right">₹{rep.totalAmount}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500">No pharmacy reports found.</p>
                  )}
                </div>
              ) : reportData && reportData.type === "Lab" ? (
                <div>
                  {Array.isArray(reportData.data) && reportData.data.length > 0 ? (
                    reportData.data.map((rep: any, index: number) => (
                      <div key={rep._id || index} className="mb-5 border border-gray-300 rounded-lg p-4 bg-gray-50 shadow-sm">
                        <h3 className="font-semibold text-teal-700 mb-2">Lab Report #{index + 1}</h3>
                        <p><strong>Doctor:</strong> {rep.doctor || getDoctorName(selectedApp)}</p>
                        <p><strong>Patient:</strong> {rep.patient}</p>
                        <p><strong>Tests:</strong> {rep.tests.join(", ")}</p>
                        <div className="mt-2 p-3 bg-gray-100 rounded"><strong>Result:</strong><p>{rep.result}</p></div>
                        <p className="text-xs text-gray-500 mt-2">Date: {new Date(rep.createdAt).toLocaleString()}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500">No lab reports found.</p>
                  )}
                </div>
              ) : reportData && reportData.type === "Radiology" ? (
                <div>
                  {Array.isArray(reportData.data) && reportData.data.length > 0 ? (
                    reportData.data.map((rep: any, index: number) => {
                      const fileUrl = `http://localhost:9000${rep.resultFile || ""}`;
                      const isImage = /\.(jpg|jpeg|png|gif)$/i.test(fileUrl);
                      const isPDF = /\.pdf$/i.test(fileUrl);

                      return (
                        <div key={rep._id || index} className="mb-5 border border-gray-300 rounded-lg p-4 bg-gray-50 shadow-sm">
                          <h3 className="font-semibold text-teal-700 mb-2">Radiology Report #{index + 1}</h3>
                          <p><strong>Doctor:</strong> {rep.doctorId?.name || getDoctorName(selectedApp)}</p>
                          <p><strong>Specialisation:</strong> {rep.doctorId?.specialisation || getDoctorSpecialisation(selectedApp)}</p>
                          <p><strong>Tests:</strong> {rep.radiologyTests?.join(", ")}</p>

                          {rep.resultFile ? (
                            <div className="mt-3">
                              <p className="font-semibold text-green-700">✅ Report Uploaded</p>
                              {isImage && <img src={fileUrl} alt="Radiology Report" className="w-full rounded-lg mt-3 border" />}
                              {isPDF && <iframe src={fileUrl} className="w-full h-[600px] border mt-3 rounded-lg"></iframe>}
                            </div>
                          ) : (
                            <p className="text-yellow-600 font-semibold mt-3">Report Pending</p>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-center text-gray-500">No radiology reports found.</p>
                  )}
                </div>
              ) : (
                <p className="text-center text-gray-500">{reportData ? "Other report types coming soon." : "Click a category to view report."}</p>
              )}

              <div className="text-right mt-4">
                <button onClick={() => { setShowReport(false); setReportData(null); }} className="px-4 py-2 bg-gray-200 rounded-md">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discharge summary modal */}
      <AnimatePresence>
        {showSummary && summaryData && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }} className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[85vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-teal-700 mb-4">🏥 {summaryData.hospital}</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p><strong>Patient:</strong> {summaryData.patient}</p>
                  <p><strong>Doctor:</strong> {summaryData.doctor}</p>
                  <p><strong>Specialisation:</strong> {summaryData.specialisation}</p>
                </div>
                <div>
                  <p><strong>Date:</strong> {new Date(summaryData.createdAt).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {new Date(summaryData.createdAt).toLocaleTimeString()}</p>
                </div>
              </div>

              <hr className="my-3" />

              <h3 className="text-lg font-semibold text-teal-700 mb-2">Pharmacy Report</h3>
              {summaryData.pharmacy.length ? (
                <div className="mb-4">
                  {summaryData.pharmacy.map((rep: any, i: number) => (
                    <div key={i} className="mb-3">
                      <p className="font-medium">Prescription {i + 1}:</p>
                      <ul className="list-disc pl-5">
                        {rep.medicines.map((m: any, idx: number) => (
                          <li key={idx}>{m.name} - {m.quantity} pcs - ₹{m.price} each</li>
                        ))}
                      </ul>
                      <p className="text-right font-semibold">Subtotal: ₹{rep.totalAmount}</p>
                    </div>
                  ))}
                </div>
              ) : <p className="text-gray-500 mb-4">No pharmacy reports.</p>}

              <h3 className="text-lg font-semibold text-teal-700 mb-2">Lab Report</h3>
              {summaryData.lab.length ? (
                <div className="mb-4">
                  <p>Lab tests completed: {summaryData.lab.length} test(s)</p>
                  <ul className="list-disc pl-5">
                    {summaryData.lab.map((test: any, i: number) => (
                      <li key={i}>{test.tests?.join(", ")} - {new Date(test.createdAt).toLocaleDateString()}</li>
                    ))}
                  </ul>
                </div>
              ) : <p className="text-gray-500 mb-4">No lab reports.</p>}

              <h3 className="text-lg font-semibold text-teal-700 mb-2">Radiology Report</h3>
              {summaryData.radiology.length ? (
                <div className="mb-4">
                  <p>Radiology tests completed: {summaryData.radiology.length} test(s)</p>
                  <ul className="list-disc pl-5">
                    {summaryData.radiology.map((test: any, i: number) => (
                      <li key={i}>{test.radiologyTests?.join(", ")} - {new Date(test.createdAt).toLocaleDateString()}</li>
                    ))}
                  </ul>
                </div>
              ) : <p className="text-gray-500 mb-4">No radiology reports.</p>}

              <hr className="my-3" />
              <h3 className="text-lg font-semibold text-teal-700 mb-3">Payment Details</h3>
              <table className="w-full text-sm border mt-2">
                <tbody>
                  <tr><td className="border p-2">Consultation Fee</td><td className="border p-2 text-right">₹{summaryData.payments.consultationFee}</td></tr>
                  <tr><td className="border p-2">Service Charge</td><td className="border p-2 text-right">₹{summaryData.payments.serviceCharge}</td></tr>
                  <tr><td className="border p-2">Lab Test</td><td className="border p-2 text-right">₹{summaryData.payments.labCharge}</td></tr>
                  <tr><td className="border p-2">Radiology Test</td><td className="border p-2 text-right">₹{summaryData.payments.radiologyCharge}</td></tr>
                  <tr><td className="border p-2">Pharmacy Total</td><td className="border p-2 text-right">₹{summaryData.payments.pharmacyTotal}</td></tr>
                  <tr className="font-bold bg-teal-50"><td className="border p-2">Total Amount</td><td className="border p-2 text-right">₹{summaryData.payments.total}</td></tr>
                </tbody>
              </table>

              <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-700"><strong>Note:</strong> This is a computer generated discharge summary. Please keep this for your records.</p>
              </div>

              <div className="text-right mt-4">
                <button onClick={() => { setShowSummary(false); setSummaryData(null); }} className="px-4 py-2 bg-gray-200 rounded-md">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
