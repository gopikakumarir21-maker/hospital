"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LabDashboard() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loginId = localStorage.getItem("loginId");
    const role = localStorage.getItem("userRole");

    if (!loginId || role !== "lab") {
      router.push("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`/api/lab/profile/${loginId}`);
        const data = await res.json();

        if (res.ok) setProfile({ ...data, password: "" });
        else setMessage(data.message || "Failed to load profile");
      } catch (err) {
        console.error("Fetch error:", err);
        setMessage("❌ Failed to load profile");
      }
    };

    fetchProfile();
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    const loginId = localStorage.getItem("loginId");

    try {
      const res = await fetch(`/api/lab/profile/${loginId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      const data = await res.json();
      setMessage(res.ok ? "✅ Profile updated successfully!" : data.message);
      if (res.ok && data) setProfile((prev) => ({ ...prev, password: "" }));
    } catch (err) {
      console.error("Update error:", err);
      setMessage("❌ Error updating profile");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-teal-100 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1
            onClick={() => router.push("/lab/home")}
            className="text-xl font-bold text-teal-700 cursor-pointer"
          >
            Aurea Care Labs
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowProfile((s) => !s)}
              className={`px-4 py-1.5 rounded-md font-medium transition ${
                showProfile
                  ? "bg-teal-600 text-white"
                  : "text-teal-700 hover:bg-teal-100"
              }`}
            >
              {showProfile ? "Close Profile" : "Profile"}
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-md transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="pt-24 pb-16 text-center">
        <h2 className="text-4xl font-bold text-teal-700 mb-3">
          🧪 Welcome to Aurea Care Labs
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Manage diagnostics efficiently with our lab management system.
        </p>
      </section>

      {/* ===== Quick Action Cards ===== */}
      <section className="pb-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div
            onClick={() => router.push("/lab/testrequest")}
            className="cursor-pointer bg-white border border-teal-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition hover:-translate-y-1"
          >
            <h4 className="text-lg font-semibold text-teal-700 mb-2">
              🧾 New Test Request
            </h4>
            <p className="text-gray-600 text-sm">
              Create and assign new lab tests efficiently.
            </p>
          </div>

          <div
            onClick={() => router.push("/lab/reports")}
            className="cursor-pointer bg-white border border-teal-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition hover:-translate-y-1"
          >
            <h4 className="text-lg font-semibold text-teal-700 mb-2">
              📊 View Reports
            </h4>
            <p className="text-gray-600 text-sm">
              View processed results and download reports.
            </p>
          </div>

          <div
            onClick={() => router.push("/lab/samples")}
            className="cursor-pointer bg-white border border-teal-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition hover:-translate-y-1"
          >
            <h4 className="text-lg font-semibold text-teal-700 mb-2">
              🧫 Manage Samples
            </h4>
            <p className="text-gray-600 text-sm">
              Track collection and processing of samples.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Profile Section (below Hero) ===== */}
      {showProfile && (
        <section className="pb-16 px-6">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 border border-teal-100">
            <h3 className="text-2xl font-bold text-teal-700 mb-6 text-center">
              🧬 Lab Profile
            </h3>

            {message && (
              <p className="text-center mb-4 text-sm text-teal-600 font-medium">
                {message}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Lab Name"
                  className="border border-gray-300 p-2 rounded-md"
                />
                <input
                  name="email"
                  value={profile.email}
                  disabled
                  className="border p-2 rounded-md bg-gray-100 text-gray-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="contact"
                  value={profile.contact}
                  onChange={handleChange}
                  placeholder="Contact Number"
                  className="border border-gray-300 p-2 rounded-md"
                />
                <input
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className="border border-gray-300 p-2 rounded-md"
                />
              </div>

              <input
                name="password"
                type="password"
                value={profile.password}
                onChange={handleChange}
                placeholder="New Password (leave blank to keep same)"
                className="border border-gray-300 p-2 w-full rounded-md"
              />

              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  className="bg-teal-600 text-white px-5 py-2 rounded-md hover:bg-teal-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* ===== Footer ===== */}
      <footer className="bg-teal-900/90 text-white text-center py-4 text-sm mt-auto">
        © {new Date().getFullYear()} Aurea Care Labs | All Rights Reserved
      </footer>
    </div>
  );
}
