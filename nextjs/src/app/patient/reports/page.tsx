// app/patient/reports/page.tsx
"use client";

import React, { useEffect, useState, useMemo, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/* ===========================
   Types (kept identical to yours)
   =========================== */
interface Medicine {
  name: string;
  morning: boolean;
  noon: boolean;
  night: boolean;
  beforeFood: boolean;
  afterFood: boolean;
  price: number;
  quantity: number;
}

interface Report {
  _id: string;
  doctorId: {
    name: string;
    specialisation: string;
    contact: string;
  };
  patientId: {
    name: string;
    age: number;
    gender: string;
    contact: string;
    address?: string;
  };
  medicines: Medicine[];
  totalAmount: number;
  dispensedAt: string;
}

interface DischargeSummary {
  _id: string;
  hospital: string;
  patient: string;
  patientId?: string;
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
  appointmentDate?: string;
  paymentStatus?: string;
  paidAt?: string;
  transactionId?: string;
}

/* ===========================
   Small presentational helpers
   =========================== */

const IconDocument = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M14 2v6h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const IconMoney = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M21 12v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M7 10a5 5 0 0 0 10 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M12 6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const IconPharmacy = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="2" y="7" width="20" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></rect>
    <path d="M7 7V4h10v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M12 10v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M9 13h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const IconLab = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M6 2h12v6a6 6 0 0 1-6 6 6 6 0 0 1-6-6V2z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M10 12v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const IconRadiology = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></circle>
    <path d="M12 3v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M12 19v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M3 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M19 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const IconClose = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

/* ===========================
   Framer motion variants
   =========================== */
const pageVariants = {
  hidden: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25, ease: "easeIn" } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
};

const modalBackdrop = {
  hidden: { opacity: 0 },
  show: { opacity: 0.6, transition: { duration: 0.2 } },
};

const modalPanel = {
  hidden: { opacity: 0, scale: 0.98, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.22 } },
  exit: { opacity: 0, scale: 0.98, y: 10, transition: { duration: 0.15 } },
};

/* ===========================
   Helper UI components (all inline)
   =========================== */

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${className}`}>{children}</span>;
}

function EmptyState({ title, subtitle, emoji = "📋" }: { title: string; subtitle?: string; emoji?: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      {subtitle && <p className="text-sm text-gray-400 mt-2">{subtitle}</p>}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse bg-white rounded-lg p-6 shadow-sm border border-gray-100">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
      <div className="h-3 bg-gray-200 rounded w-1/2 mb-6" />
      <div className="grid grid-cols-3 gap-3">
        <div className="h-10 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

/* ===========================
   Main component
   =========================== */

export default function PatientPharmacyReports() {
  // --- keep your exact state names & logic intact ---
  const [reports, setReports] = useState<Report[]>([]);
  const [dischargeSummaries, setDischargeSummaries] = useState<DischargeSummary[]>([]);
  const [selectedSummary, setSelectedSummary] = useState<DischargeSummary | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [patientInfo, setPatientInfo] = useState<{id: string, name: string} | null>(null);

  // Extra presentational state
  const [activeTab, setActiveTab] = useState<"all" | "discharge" | "pharmacy" | "payments">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "requested" | "paid">("all");
  const [compactView, setCompactView] = useState(false);
  const [printMode, setPrintMode] = useState(false);

  // keep the original logic exactly (useEffect + getPatientInfo + fetchData)
  useEffect(() => {
    const getPatientInfo = () => {
      try {
        const userData = localStorage.getItem("userData");
        const userRole = localStorage.getItem("userRole");
        
        console.log("🔍 Checking localStorage...");
        console.log("userData:", userData);
        console.log("userRole:", userRole);
        
        if (userRole !== "patient") {
          console.log("❌ User is not a patient");
          return null;
        }

        let patientId = "";
        let patientName = "";

        // Method 1: From userData object
        if (userData) {
          const parsedData = JSON.parse(userData);
          console.log("📋 Parsed userData:", parsedData);
          
          patientId = parsedData.userId || parsedData._id || parsedData.id;
          patientName = parsedData.name || parsedData.fullName || parsedData.username;
        }

        // Method 2: From individual localStorage items
        if (!patientId) {
          patientId = localStorage.getItem("patientId") || 
                      localStorage.getItem("userId") || 
                      localStorage.getItem("loginId");
        }
        
        if (!patientName) {
          patientName = localStorage.getItem("userName") || 
                        localStorage.getItem("patientName") || 
                        localStorage.getItem("name");
        }

        console.log("✅ Final patient info:", { patientId, patientName });

        if (patientId && patientName) {
          return { id: patientId, name: patientName };
        }
        
        console.log("❌ No patient info found");
        return null;
      } catch (err) {
        console.error("❌ Error getting patient info:", err);
        return null;
      }
    };

    const info = getPatientInfo();
    console.log("👤 Patient info found:", info);
    setPatientInfo(info);
    
    if (!info) {
      setError("Please log in as a patient to view your reports. No patient information found.");
      setLoading(false);
      return;
    }

    fetchData(info); // ഇവിടെയാണ് fetchData call ചെയ്യുന്നത്
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ===========================
     fetchData: preserve exactly as in your original file
     =========================== */
  const fetchData = async (patientInfoParam: {id: string, name: string}) => {
    try {
      setLoading(true);
      setError("");
      
      console.log("📡 Fetching data for patient:", patientInfoParam);

      // 1. Try multiple methods to fetch discharge summaries
      let summariesData: any[] = [];
      
      // Method 1: Try by patient ID first
      try {
        console.log("🔄 Trying to fetch by patient ID...");
        const summariesByIdRes = await fetch(`/api/doctornote/discharge-summaries/patient/${patientInfoParam.id}`);
        
        if (summariesByIdRes.ok) {
          const dataById = await summariesByIdRes.json();
          summariesData = Array.isArray(dataById) ? dataById : [];
          console.log("📄 Discharge summaries by ID:", summariesData);
        } else {
          console.log("❌ No summaries found by ID");
        }
      } catch (idError) {
        console.error("❌ Error fetching discharge summaries by ID:", idError);
      }

      // Method 2: If no results by ID, try by patient name
      if (summariesData.length === 0) {
        try {
          console.log("🔄 Trying to fetch by patient name...");
          const summariesByNameRes = await fetch(`http://localhost:9000/api/doctornote/discharge-summaries/patient-name/${encodeURIComponent(patientInfoParam.name)}`);
          
          if (summariesByNameRes.ok) {
            const dataByName = await summariesByNameRes.json();
            summariesData = Array.isArray(dataByName) ? dataByName : [];
            console.log("📄 Discharge summaries by name:", summariesData);
          } else {
            console.log("❌ No summaries found by name");
          }
        } catch (nameError) {
          console.error("❌ Error fetching discharge summaries by name:", nameError);
        }
      }

      // Method 3: Check all summaries and filter client-side
      if (summariesData.length === 0) {
        try {
          console.log("🔄 Fetching all summaries to filter...");
          const allSummariesRes = await fetch(`http://localhost:9000/api/doctornote/discharge-summaries`);
          
          if (allSummariesRes.ok) {
            const allData = await allSummariesRes.json();
            // Filter by patient name (case insensitive)
            summariesData = allData.filter((summary: any) => 
              summary.patient?.toLowerCase().includes(patientInfoParam.name.toLowerCase()) ||
              summary.patientId === patientInfoParam.id
            );
            console.log("📄 Filtered summaries:", summariesData);
          }
        } catch (allError) {
          console.error("❌ Error fetching all summaries:", allError);
        }
      }

      // 2. Set discharge summaries
      setDischargeSummaries(summariesData);

      // 3. Process pharmacy reports from discharge summaries
      const pharmacyReports = summariesData
        .filter((summary: any) => summary.pharmacy && summary.pharmacy.length > 0)
        .map((summary: any) => ({
          _id: summary._id,
          doctorId: {
            name: summary.doctor || "Doctor",
            specialisation: summary.specialisation || "General",
            contact: "Not available"
          },
          patientId: {
            name: summary.patient || patientInfoParam.name,
            age: 0,
            gender: "Unknown",
            contact: "Not available"
          },
          medicines: summary.pharmacy[0]?.medicines || [],
          totalAmount: summary.payments?.pharmacyTotal || 0,
          dispensedAt: summary.createdAt
        }));
      
      console.log("💊 Pharmacy reports:", pharmacyReports);
      setReports(pharmacyReports);

    } catch (err: any) {
      console.error("❌ Overall error fetching data:", err);
      setError(err.message || "Something went wrong while loading data.");
    } finally {
      setLoading(false);
    }
  };

  /* ===========================
     Payment handlers (kept identical)
     =========================== */
  const handlePayNow = (summary: DischargeSummary) => {
    setSelectedSummary(summary);
    setShowPaymentModal(true);
  };

  const handleConfirmPayment = async () => {
    if (!selectedSummary) return;

    try {
      console.log("💳 Processing payment for:", selectedSummary._id);
      const res = await fetch(`http://localhost:9000/api/doctornote/discharge-summaries/${selectedSummary._id}/update-payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentStatus: "paid",
          transactionId: `TXN${Date.now()}` // Generate a simple transaction ID
        }),
      });

      if (res.ok) {
        alert("✅ Payment completed successfully!");
        
        // Update local state
        setDischargeSummaries(prev => 
          prev.map(item => 
            item._id === selectedSummary._id 
              ? { 
                  ...item, 
                  paymentStatus: "paid",
                  paidAt: new Date().toISOString(),
                  transactionId: `TXN${Date.now()}`
                }
              : item
          )
        );
        
        setShowPaymentModal(false);
        setSelectedSummary(null);
      } else {
        const errorText = await res.text();
        throw new Error(`Failed to process payment: ${errorText}`);
      }
    } catch (err: any) {
      console.error(err);
      alert(`⚠️ Error: ${err.message}`);
    }
  };

  const handleViewSummary = (summary: DischargeSummary) => {
    if (summary.paymentStatus !== "paid") {
      alert("Please complete the payment to view discharge summary");
      return;
    }
    setSelectedSummary(summary);
    setShowSummaryModal(true);
  };

  const handleRequestPayment = async (summary: DischargeSummary) => {
    try {
      console.log("💰 Requesting payment for:", summary._id);
      const res = await fetch(`http://localhost:9000/api/doctornote/discharge-summaries/${summary._id}/request-payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientName: patientInfo?.name,
          amount: summary.payments.total,
          doctor: summary.doctor
        }),
      });

      if (res.ok) {
        alert("✅ Payment request sent to admin!");
        
        // Update local state
        setDischargeSummaries(prev => 
          prev.map(item => 
            item._id === summary._id 
              ? { ...item, paymentStatus: "requested" }
              : item
          )
        );
      } else {
        throw new Error("Failed to request payment");
      }
    } catch (err: any) {
      console.error(err);
      alert(`⚠️ Error: ${err.message}`);
    }
  };

  // Helper function to get payment status badge (kept identical)
  const getPaymentStatusBadge = (summary: DischargeSummary) => {
    switch (summary.paymentStatus) {
      case "requested":
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">Payment Requested</span>;
      case "paid":
        return <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Paid</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">Pending</span>;
    }
  };

  /* ===========================
     Derived / filtered lists for UI (presentational only)
     =========================== */

  const filteredSummaries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dischargeSummaries.filter((s) => {
      if (filterStatus !== "all") {
        if (filterStatus === "pending" && (s.paymentStatus === "requested" || s.paymentStatus === "paid")) return false;
        if (filterStatus === "requested" && s.paymentStatus !== "requested") return false;
        if (filterStatus === "paid" && s.paymentStatus !== "paid") return false;
      }
      if (!q) return true;
      return (
        s.patient?.toLowerCase().includes(q) ||
        s.doctor?.toLowerCase().includes(q) ||
        s.hospital?.toLowerCase().includes(q) ||
        s._id?.toLowerCase().includes(q)
      );
    });
  }, [dischargeSummaries, searchQuery, filterStatus]);

  /* ===========================
     Print / export helpers
     =========================== */
  const printRef = useRef<HTMLDivElement | null>(null);
  const handlePrint = () => {
    // open a new window with printable content from printRef
    if (!printRef.current) return;
    const printContents = printRef.current.innerHTML;
    const w = window.open("", "_blank", "width=900,height=700");
    if (!w) return;
    w.document.write(`
      <html>
        <head>
          <title>Discharge Summary</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial; padding: 20px; color: #111827; }
            table { width: 100%; border-collapse: collapse; margin-top: 12px; }
            td, th { border: 1px solid #e5e7eb; padding: 8px; text-align: left; }
            h1 { color: #0f172a; }
          </style>
        </head>
        <body>${printContents}</body>
      </html>
    `);
    w.document.close();
    w.focus();
    setTimeout(() => {
      w.print();
      w.close();
    }, 300);
  };

  /* ===========================
     UI Render
     =========================== */

  if (loading) {
    return (
      <motion.div variants={pageVariants} initial="hidden" animate="enter" className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-extrabold text-blue-700">🧾 Patient Reports & Payments</h1>
              <p className="text-sm text-gray-500 mt-1">Fetching the latest summaries for you...</p>
            </div>
            <div>
              <Badge className="bg-blue-50 text-blue-700 border border-blue-100">Loading</Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div variants={pageVariants} initial="hidden" animate="enter" className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 border border-red-50">
            <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ Unable to load reports</h2>
            <p className="text-gray-700 mb-4">{error}</p>
            {patientInfo && (
              <div className="flex gap-3">
                <button
                  onClick={() => fetchData(patientInfo)}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Retry
                </button>
                <button
                  onClick={() => { localStorage.clear(); window.location.reload(); }}
                  className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
                >
                  Clear local data
                </button>
              </div>
            )}
            <div className="mt-4 text-sm text-gray-500">
              <p>Debug: {patientInfo ? JSON.stringify(patientInfo) : "No patient info"}</p>
              <p>If this persists, contact support.</p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="enter" className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-blue-700">🧾 Patient Reports & Payments</h1>
            <p className="text-sm text-gray-500 mt-1">Manage discharge summaries, pharmacy bills and payments — all in one place.</p>
            {patientInfo && (
              <div className="mt-3 text-sm text-gray-600">
                <span className="font-medium">Welcome,</span> <span className="font-semibold">{patientInfo.name}</span> — <span className="text-gray-500">ID: {patientInfo.id}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white rounded-lg p-2 shadow-sm border border-gray-100">
              <button
                onClick={() => { setActiveTab("all"); }}
                className={`px-3 py-1 rounded-md text-sm ${activeTab === "all" ? "bg-blue-600 text-white" : "text-gray-700"}`}
              >
                All
              </button>
              <button
                onClick={() => { setActiveTab("discharge"); }}
                className={`px-3 py-1 rounded-md text-sm ${activeTab === "discharge" ? "bg-blue-600 text-white" : "text-gray-700"}`}
              >
                Discharge
              </button>
              <button
                onClick={() => { setActiveTab("pharmacy"); }}
                className={`px-3 py-1 rounded-md text-sm ${activeTab === "pharmacy" ? "bg-blue-600 text-white" : "text-gray-700"}`}
              >
                Pharmacy
              </button>
              <button
                onClick={() => { setActiveTab("payments"); }}
                className={`px-3 py-1 rounded-md text-sm ${activeTab === "payments" ? "bg-blue-600 text-white" : "text-gray-700"}`}
              >
                Payments
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by doctor / hospital / id"
                className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:ring-2 focus:ring-blue-200"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm"
              >
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="requested">Requested</option>
                <option value="paid">Paid</option>
              </select>

              <button
                onClick={() => setCompactView((s) => !s)}
                className="px-3 py-2 rounded-lg bg-white border border-gray-200 hover:shadow-sm text-sm"
                title="Toggle compact view"
              >
                {compactView ? "Expanded" : "Compact"}
              </button>

              <button
                onClick={() => { setPrintMode(true); setTimeout(handlePrint, 200); setTimeout(() => setPrintMode(false), 900); }}
                className="px-3 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                Print
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column: Discharge Summaries */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
              <h2 className="text-xl font-bold text-blue-700 mb-3">📄 Discharge Summaries</h2>

              {filteredSummaries.length === 0 ? (
                <EmptyState title="No discharge summaries found." subtitle="Your discharge summaries will appear here after your doctor generates them." emoji="📋" />
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {filteredSummaries.map((summary) => (
                      <motion.div
                        layout
                        key={summary._id}
                        variants={cardVariants}
                        initial="hidden"
                        animate="show"
                        exit="hidden"
                        className={`bg-white p-5 rounded-xl shadow-sm border ${compactView ? "text-sm" : ""}`}
                      >
                        <div className="flex justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-800">
                              Discharge — {new Date(summary.createdAt).toLocaleDateString()}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                              <strong>Doctor:</strong> {summary.doctor} <span className="text-gray-300">•</span> <strong>Hospital:</strong> {summary.hospital}
                            </p>
                            {summary.appointmentDate && <p className="text-sm text-gray-400 mt-1">Appointment: {summary.appointmentDate}</p>}
                          </div>

                          <div className="text-right">
                            <div className="mb-2">{getPaymentStatusBadge(summary)}</div>
                            <div className="text-lg font-bold text-blue-700">₹{summary.payments.total}</div>
                          </div>
                        </div>

                        <div className="mt-4 flex gap-2 justify-end">
                          <button
                            onClick={() => handleViewSummary(summary)}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                          >
                            View Summary
                          </button>

                          {summary.paymentStatus === "requested" && (
                            <button
                              onClick={() => handlePayNow(summary)}
                              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                            >
                              Pay Now
                            </button>
                          )}

                          {(!summary.paymentStatus || summary.paymentStatus === "pending") && (
                            <button
                              onClick={() => handleRequestPayment(summary)}
                              className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                            >
                              Request Payment
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>

            {/* Payment Requests */}
            <motion.div initial="hidden" animate="show" className="mt-6">
              <h2 className="text-xl font-bold text-blue-700 mb-3">💰 Payment Requests</h2>

              {dischargeSummaries.filter(summary => summary.paymentStatus === "requested").length === 0 ? (
                <EmptyState title="No payment requests found." subtitle="Payment requests will appear here when the admin sends them." emoji="💳" />
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {dischargeSummaries
                      .filter(summary => summary.paymentStatus === "requested")
                      .map((summary) => (
                        <motion.div
                          key={summary._id}
                          variants={cardVariants}
                          initial="hidden"
                          animate="show"
                          exit="hidden"
                          className="bg-white p-5 rounded-xl shadow-sm border"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-gray-800">
                                Discharge — {new Date(summary.createdAt).toLocaleDateString()}
                              </h3>
                              <p className="text-sm text-gray-500 mt-1">
                                <strong>Doctor:</strong> {summary.doctor} ({summary.specialisation})
                              </p>
                              <p className="text-sm text-gray-400 mt-1"><strong>Hospital:</strong> {summary.hospital}</p>
                            </div>
                            <div className="text-right">
                              <div className="mb-2">{getPaymentStatusBadge(summary)}</div>
                              <div className="text-lg font-bold text-blue-700">₹{summary.payments.total}</div>
                            </div>
                          </div>

                          <div className="mt-4 flex gap-2 justify-end">
                            <button
                              onClick={() => handleViewSummary(summary)}
                              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                            >
                              View Summary
                            </button>
                            <button
                              onClick={() => handlePayNow(summary)}
                              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                            >
                              Pay Now
                            </button>
                          </div>
                        </motion.div>
                      ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>

            {/* Pharmacy Reports */}
            <motion.div initial="hidden" animate="show" className="mt-6">
              <h2 className="text-xl font-bold text-blue-700 mb-3">🧾 Pharmacy Reports</h2>

              {reports.length === 0 ? (
                <EmptyState title="No pharmacy reports found." subtitle="Pharmacy reports will appear here after prescriptions are dispensed." emoji="💊" />
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {reports.map((r) => (
                      <motion.div
                        key={r._id}
                        variants={cardVariants}
                        initial="hidden"
                        animate="show"
                        exit="hidden"
                        className="bg-white p-5 rounded-xl shadow-sm border"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-800 text-lg">
                              {new Date(r.dispensedAt).toLocaleDateString()}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                              <strong>Doctor:</strong> {r.doctorId.name} ({r.doctorId.specialisation})
                            </p>
                            <p className="text-sm text-gray-400 mt-1"><strong>Contact:</strong> {r.doctorId.contact}</p>
                          </div>

                          <div className="text-right">
                            <div className="text-lg font-bold text-blue-700">₹{r.totalAmount}</div>
                            <div className="text-xs text-gray-400 mt-1">Dispensed</div>
                          </div>
                        </div>

                        <div className="mt-4 overflow-x-auto">
                          <table className="min-w-full text-sm border-collapse">
                            <thead className="bg-blue-50 text-left">
                              <tr>
                                <th className="p-2 border text-left">Name</th>
                                <th className="p-2 border text-center">Morning</th>
                                <th className="p-2 border text-center">Noon</th>
                                <th className="p-2 border text-center">Night</th>
                                <th className="p-2 border text-center">B.Food</th>
                                <th className="p-2 border text-center">A.Food</th>
                                <th className="p-2 border text-center">Qty</th>
                                <th className="p-2 border text-right">Price</th>
                              </tr>
                            </thead>
                            <tbody>
                              {r.medicines.map((m, i) => (
                                <tr key={i} className="even:bg-gray-50">
                                  <td className="p-2 border">{m.name}</td>
                                  <td className="p-2 border text-center">{m.morning ? "✔" : ""}</td>
                                  <td className="p-2 border text-center">{m.noon ? "✔" : ""}</td>
                                  <td className="p-2 border text-center">{m.night ? "✔" : ""}</td>
                                  <td className="p-2 border text-center">{m.beforeFood ? "✔" : ""}</td>
                                  <td className="p-2 border text-center">{m.afterFood ? "✔" : ""}</td>
                                  <td className="p-2 border text-center">{m.quantity}</td>
                                  <td className="p-2 border text-right">₹{m.price}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-3 text-right font-semibold">Total: ₹{r.totalAmount}</div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right column: Summary Card, quick actions */}
          <aside className="space-y-6">
            <motion.div variants={cardVariants} initial="hidden" animate="show" className="bg-white p-5 rounded-xl shadow-sm border">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Account Summary</h3>
                  <p className="text-sm text-gray-500 mt-1">Quick overview of your most recent bills & payments</p>
                </div>
                <div>
                  <Badge className="bg-blue-50 text-blue-700 border border-blue-100">Patient</Badge>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Outstanding</p>
                    <p className="text-xl font-bold text-red-600">₹{
                      dischargeSummaries.reduce((acc, s) => {
                        if (s.paymentStatus !== "paid") return acc + (s.payments?.total || 0);
                        return acc;
                      }, 0)
                    }</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Paid</p>
                    <p className="text-xl font-bold text-green-600">₹{
                      dischargeSummaries.reduce((acc, s) => {
                        if (s.paymentStatus === "paid") return acc + (s.payments?.total || 0);
                        return acc;
                      }, 0)
                    }</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => { const unpaid = dischargeSummaries.find(s => s.paymentStatus !== "paid"); if (unpaid) handlePayNow(unpaid) }}
                    className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                  >
                    Pay Next Bill
                  </button>

                  <button
                    onClick={() => setSearchQuery("")}
                    className="px-3 py-2 bg-white border border-gray-200 rounded"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} initial="hidden" animate="show" className="bg-white p-5 rounded-xl shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  <IconDocument /> <span>Download All Summaries</span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600" onClick={() => alert("Feature not implemented")}>
                  <IconPharmacy /> <span>Request Repeat Medication</span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 bg-white border border-gray-200 rounded hover:shadow-sm" onClick={() => alert("Contacting support...")}>
                  <IconLab /> <span>Contact Lab / Radiology</span>
                </button>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} initial="hidden" animate="show" className="bg-white p-5 rounded-xl shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Tips</h3>
              <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                <li>Pay online to view locked discharge summaries instantly.</li>
                <li>Keep a copy of transaction IDs for future reference.</li>
                <li>Contact admin for any billing disputes.</li>
              </ul>
            </motion.div>
          </aside>
        </div>

        {/* Print area (hidden visually but used for printable export) */}
        <div className="hidden" aria-hidden>
          <div ref={printRef}>
            <h2>Patient Discharge Summaries</h2>
            {dischargeSummaries.map((s) => (
              <div key={s._id}>
                <h3>{s.hospital} - {s.doctor}</h3>
                <p>Date: {new Date(s.createdAt).toLocaleDateString()}</p>
                <p>Total: ₹{s.payments.total}</p>
                <hr />
              </div>
            ))}
          </div>
        </div>

        {/* Payment Confirmation Modal (keep behavior identical) */}
        <AnimatePresence>
          {showPaymentModal && selectedSummary && (
            <>
              <motion.div initial="hidden" animate="show" exit="hidden" variants={modalBackdrop} className="fixed inset-0 bg-black z-40" />
              <motion.div initial="hidden" animate="show" exit="hidden" variants={modalPanel} className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-2xl border border-gray-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-blue-700">Confirm Payment</h3>
                      <p className="text-sm text-gray-500 mt-1">Complete payment to view the full discharge summary.</p>
                    </div>
                    <button onClick={() => { setShowPaymentModal(false); setSelectedSummary(null); }} className="p-2 rounded hover:bg-gray-100">
                      <IconClose />
                    </button>
                  </div>

                  <div className="mt-4">
                    <p><strong>Patient:</strong> {selectedSummary.patient}</p>
                    <p><strong>Doctor:</strong> {selectedSummary.doctor}</p>
                    <p><strong>Hospital:</strong> {selectedSummary.hospital}</p>

                    <div className="mt-4 p-4 bg-yellow-50 border border-yellow-100 rounded">
                      <p className="text-sm text-yellow-700">After payment you can view and download the complete discharge summary.</p>
                      <div className="mt-3 text-lg font-semibold text-green-700">Total: ₹{selectedSummary.payments.total}</div>
                    </div>

                    <div className="mt-4 flex gap-3 justify-end">
                      <button onClick={() => { setShowPaymentModal(false); setSelectedSummary(null); }} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
                      <button onClick={handleConfirmPayment} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Confirm Payment</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Discharge Summary Modal (keeps all content and controls intact) */}
        <AnimatePresence>
          {showSummaryModal && selectedSummary && (
            <>
              <motion.div initial="hidden" animate="show" exit="hidden" variants={modalBackdrop} className="fixed inset-0 bg-black z-40" />
              <motion.div initial="hidden" animate="show" exit="hidden" variants={modalPanel} className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-gray-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-bold text-blue-700 mb-1">🏥 {selectedSummary.hospital} - Discharge Summary</h2>
                      <p className="text-sm text-gray-500">Generated: {new Date(selectedSummary.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-blue-50 text-blue-700 border border-blue-100">{getPaymentStatusBadge(selectedSummary)}</Badge>
                      <button onClick={() => { setShowSummaryModal(false); setSelectedSummary(null); }} className="p-2 rounded hover:bg-gray-100">
                        <IconClose />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <p><strong>Patient:</strong> {selectedSummary.patient}</p>
                      <p><strong>Doctor:</strong> {selectedSummary.doctor}</p>
                      <p><strong>Specialisation:</strong> {selectedSummary.specialisation}</p>
                    </div>
                    <div>
                      <p><strong>Date:</strong> {new Date(selectedSummary.createdAt).toLocaleDateString()}</p>
                      <p><strong>Payment Status:</strong> {getPaymentStatusBadge(selectedSummary)}</p>
                      {selectedSummary.paidAt && <p><strong>Paid On:</strong> {new Date(selectedSummary.paidAt).toLocaleDateString()}</p>}
                      {selectedSummary.transactionId && <p><strong>Transaction ID:</strong> {selectedSummary.transactionId}</p>}
                    </div>
                  </div>

                  <hr className="my-4" />

                  <h3 className="text-lg font-semibold text-blue-700 mb-2">Pharmacy Report</h3>
                  {selectedSummary.pharmacy && selectedSummary.pharmacy.length ? (
                    <div className="mb-4">
                      {selectedSummary.pharmacy.map((rep: any, i: number) => (
                        <div key={i} className="mb-3 bg-gray-50 p-3 rounded">
                          <p className="font-medium">Prescription {i + 1}:</p>
                          <ul className="list-disc pl-5 text-sm">
                            {rep.medicines && rep.medicines.map((m: any, idx: number) => (
                              <li key={idx}>{m.name} - {m.quantity} pcs - ₹{m.price} each</li>
                            ))}
                          </ul>
                          <p className="text-right font-semibold">Subtotal: ₹{rep.totalAmount}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 mb-4">No pharmacy reports.</p>
                  )}

                  <h3 className="text-lg font-semibold text-blue-700 mb-2">Lab Report</h3>
                  {selectedSummary.lab && selectedSummary.lab.length ? (
                    <div className="mb-4">
                      <p>Lab tests completed: {selectedSummary.lab.length} test(s)</p>
                      <ul className="list-disc pl-5">
                        {selectedSummary.lab.map((test: any, i: number) => (
                          <li key={i}>
                            {test.tests?.join(", ")} - {new Date(test.createdAt).toLocaleDateString()}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="text-gray-500 mb-4">No lab reports.</p>
                  )}

                  <h3 className="text-lg font-semibold text-blue-700 mb-2">Radiology Report</h3>
                  {selectedSummary.radiology && selectedSummary.radiology.length ? (
                    <div className="mb-4">
                      <p>Radiology tests completed: {selectedSummary.radiology.length} test(s)</p>
                      <ul className="list-disc pl-5">
                        {selectedSummary.radiology.map((test: any, i: number) => (
                          <li key={i}>
                            {test.radiologyTests?.join(", ")} - {new Date(test.createdAt).toLocaleDateString()}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="text-gray-500 mb-4">No radiology reports.</p>
                  )}

                  <hr className="my-3" />
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Payment Details</h3>
                  <table className="w-full text-sm border mt-2">
                    <tbody>
                      <tr><td className="border p-2">Consultation Fee</td><td className="border p-2 text-right">₹{selectedSummary.payments.consultationFee}</td></tr>
                      <tr><td className="border p-2">Service Charge</td><td className="border p-2 text-right">₹{selectedSummary.payments.serviceCharge}</td></tr>
                      <tr><td className="border p-2">Lab Test</td><td className="border p-2 text-right">₹{selectedSummary.payments.labCharge}</td></tr>
                      <tr><td className="border p-2">Radiology Test</td><td className="border p-2 text-right">₹{selectedSummary.payments.radiologyCharge}</td></tr>
                      <tr><td className="border p-2">Pharmacy Total</td><td className="border p-2 text-right">₹{selectedSummary.payments.pharmacyTotal}</td></tr>
                      <tr className="font-bold bg-blue-50"><td className="border p-2">Total Amount</td><td className="border p-2 text-right">₹{selectedSummary.payments.total}</td></tr>
                    </tbody>
                  </table>

                  <div className="mt-6 p-3 bg-yellow-50 border border-yellow-100 rounded">
                    <p className="text-sm text-yellow-700">
                      <strong>Note:</strong> This is a computer generated discharge summary. Please keep this for your records.
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end gap-3">
                    <button onClick={() => setShowSummaryModal(false)} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Close</button>
                    <button onClick={() => { handlePrint(); }} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Print</button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
