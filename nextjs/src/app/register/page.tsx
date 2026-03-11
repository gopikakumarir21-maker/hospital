"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    address: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/patient/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    alert(data.message);
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hospital-bg.jpg')" }} // 🏥 same as login page bg
    >
      {/* Overlay tint */}
      <div className="absolute inset-0 bg-teal-900/40 backdrop-blur-sm" />

      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/20 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="flex items-center space-x-2">
            <Image src="/logo.png" alt="Logo" width={40} height={40} />
            <h1 className="text-xl font-bold text-white">Aurea Care</h1>
          </div>
          <button
            onClick={() => router.push("/login")}
            className="bg-white/20 text-white font-semibold px-4 py-2 rounded-lg hover:bg-white/30 transition"
          >
            Login
          </button>
        </div>
      </nav>

      {/* ===== REGISTRATION FORM ===== */}
      <main className="flex-grow flex items-center justify-center px-6 pt-28 pb-16 relative z-10">
        <div className="w-full max-w-3xl bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-10 animate-fadeIn">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white drop-shadow-md">
              Patient Registration
            </h2>
            <p className="text-white/80 mt-2">
              Create your account to access Aurea Care services
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-white/90 text-sm mb-1">Full Name</label>
              <input
                name="name"
                placeholder="Enter your full name"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-white/90 text-sm mb-1">Age</label>
              <input
                name="age"
                placeholder="Enter your age"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-white/90 text-sm mb-1">Gender</label>
              <select
                name="gender"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/90 text-sm mb-1">Address</label>
              <input
                name="address"
                placeholder="Enter your address"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-white/90 text-sm mb-1">Phone</label>
              <input
                name="phone"
                placeholder="Enter your phone number"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-white/90 text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/90 text-sm mb-1">Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                onChange={handleChange}
                className="w-full bg-white/70 text-gray-800 border border-white/40 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none"
                required
              />
            </div>

            <div className="md:col-span-2 text-center mt-6">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-400 text-white font-semibold py-2 rounded-xl shadow hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300"
              >
                Register
              </button>
            </div>
          </form>

          <p className="text-center text-white/90 mt-6 text-sm">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-teal-200 font-semibold hover:underline"
            >
              Login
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
