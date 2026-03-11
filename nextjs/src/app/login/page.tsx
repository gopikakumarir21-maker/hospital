"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }

      // ✅ Save login info
      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.role);
      localStorage.setItem("loginId", data.loginId);
      if (data.role === "patient") {
        localStorage.setItem("patientName", data.patientName);
      }

      // alert("Login successful!");

      if (data.role === "admin") router.push("/admin/dashboard");
      else if (data.role === "patient") router.push("/patient/home");
      else if (data.role === "doctor") router.push("/doctor/home");
      else if (data.role === "pharmacy") router.push("/pharmacy/home");
      else if (data.role === "lab") router.push("/lab/home");
      else if (data.role === "radiology") router.push("/radiology/home");
      else router.push("/dashboard");
    } catch (err) {
      console.error(err);
      // setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hospital-bg.jpg')" }} // 🏥 Replace with your image
    >
      {/* Overlay tint */}
      <div className="absolute inset-0 bg-teal-900/30 backdrop-blur-sm" />

      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/20 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="flex items-center space-x-2">
            <Image src="/logo.png" alt="Logo" width={40} height={40} />
            <h1 className="text-xl font-bold text-white">Aurea Care</h1>
          </div>
          <ul className="hidden md:flex space-x-6 text-white/80 font-medium">
            <li>
              <button
                onClick={() => router.push("/")}
                className="hover:text-white transition"
              >
                Home
              </button>
            </li>
            <li>
            </li>
          </ul>
        </div>
      </nav>

      {/* ===== LOGIN FORM ===== */}
      <main className="flex-grow flex items-center justify-center px-6 pt-32 pb-16 relative z-10">
        <div className="w-full max-w-md bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-10 animate-fadeIn">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white drop-shadow-md">
              Welcome Back
            </h2>
            <p className="text-white/80 mt-2">Login to your Aurea Care account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-100 text-red-800 p-2 rounded text-center text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm text-white/90 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none placeholder-gray-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-white/90 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none placeholder-gray-500"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 text-white/90">
                <input type="checkbox" className="accent-teal-500" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-teal-200 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-400 text-white font-semibold py-2 rounded-xl shadow hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300"
            >
              Login
            </button>
          </form>

          <p className="text-center text-white/90 mt-6 text-sm">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="text-teal-200 font-semibold hover:underline"
            >
              Register
            </a>
          </p>
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-teal-900/80 text-white pt-10 pb-4 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-xl font-bold">Aurea Care</span>
            </div>
            <p className="text-teal-100 text-sm mb-3 leading-relaxed">
              Modern healthcare for modern lives — trusted doctors, smart care,
              and seamless experience.
            </p>
            <div className="flex space-x-3 mt-2">
              <a href="#" className="hover:text-cyan-300 transition">🌐</a>
              <a href="#" className="hover:text-cyan-300 transition">📘</a>
              <a href="#" className="hover:text-cyan-300 transition">📸</a>
              <a href="#" className="hover:text-cyan-300 transition">🐦</a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 border-b border-teal-700 pb-1">
              Quick Links
            </h3>
            <ul className="space-y-1 text-teal-100 text-sm">
              {["Home", "About Us", "Departments", "Doctors", "Patient Login", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-cyan-300 transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 border-b border-teal-700 pb-1">
              Departments
            </h3>
            <ul className="space-y-1 text-teal-100 text-sm">
              {["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology", "Surgery"].map(
                (dept) => (
                  <li key={dept}>
                    <a href="#" className="hover:text-cyan-300 transition">
                      {dept}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 border-b border-teal-700 pb-1">
              Contact Info
            </h3>
            <ul className="space-y-1 text-teal-100 text-sm">
              <li>📍 123 Health Avenue, Kochi</li>
              <li>📞 +91 98765 43210</li>
              <li>📧 info@aureacare.com</li>
              <li>🕐 Mon–Sat: 8 AM – 8 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-800 mt-6 pt-3 text-center text-teal-200 text-xs">
          © {new Date().getFullYear()} Aurea Care | All Rights Reserved
        </div>
      </footer>
    </div>
  );
}
