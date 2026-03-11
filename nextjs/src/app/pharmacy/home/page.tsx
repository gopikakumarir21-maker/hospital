"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PharmacyHome() {
  const router = useRouter();
  const [pharmacy, setPharmacy] = useState<any>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    password: "",
  });

  useEffect(() => {
    const loginId = localStorage.getItem("loginId");
    const role = localStorage.getItem("userRole");
    if (!loginId || role !== "pharmacy") {
      router.push("/login");
      return;
    }

    fetch(`/api/pharmacy/profile/${loginId}`)
      .then((res) => res.json())
      .then((data) => {
        setPharmacy(data);
        setForm({
          name: data.name,
          contact: data.contact,
          password: "",
        });
      })
      .catch((err) => console.error("Error fetching profile:", err));
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    const loginId = localStorage.getItem("loginId");
    const res = await fetch(`/api/pharmacy/profile/${loginId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Profile updated successfully!");
      setPharmacy(data.pharmacy);
      setEditMode(false);
    } else {
      alert(data.message || "Update failed");
    }
  };

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

  if (!pharmacy) {
    return <p className="text-center mt-20 text-gray-600">Loading profile...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-green-100 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={40} height={40} />
            <h1 className="text-lg font-semibold text-green-700">Aurea Care Pharmacy</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/pharmacy/home")}
              className="text-green-700 hover:text-green-500 font-medium transition"
            >
              Home
            </button>
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="text-green-700 hover:text-green-500 font-medium transition"
            >
              Profile
            </button>
            <button
              onClick={logout}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full hover:shadow-md transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
          Welcome {pharmacy.name || "Pharmacy Staff"}
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-lg">
          Manage prescriptions, dispense medicines, and serve patients efficiently.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => router.push("/pharmacy/prescriptions")}
            className="bg-gradient-to-r from-green-500 to-emerald-400 text-white px-6 py-3 rounded-full font-medium hover:scale-[1.02] shadow-lg transition-transform"
          >
            View Prescriptions
          </button>

    
          <button
            onClick={() => router.push("/pharmacy/stock")}
            className="bg-gradient-to-r from-green-500 to-emerald-400 text-white px-6 py-3 rounded-full font-medium hover:scale-[1.02] shadow-lg transition-transform"
          >
            Manage Stock
          </button>
        </div>
      </section>

      {/* ===== Profile Section ===== */}
      {showProfile && (
        <section className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-semibold text-green-700 mb-6 text-center">
            My Profile
          </h3>

          {!editMode ? (
            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium text-green-600">Name:</span>
                <span>{pharmacy.name}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium text-green-600">Contact:</span>
                <span>{pharmacy.contact}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium text-green-600">Password:</span>
                <span className="text-gray-400">••••••••</span>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setEditMode(true)}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-5 py-2 rounded-md shadow-md hover:scale-[1.02] transition"
                >
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-600 font-medium">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full mt-1 p-2 border rounded-md border-green-400 focus:ring-2 focus:ring-green-300"
                  />
                </div>

                <div>
                  <label className="text-gray-600 font-medium">Contact</label>
                  <input
                    name="contact"
                    value={form.contact}
                    onChange={handleChange}
                    className="w-full mt-1 p-2 border rounded-md border-green-400 focus:ring-2 focus:ring-green-300"
                  />
                </div>

                <div>
                  <label className="text-gray-600 font-medium">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full mt-1 p-2 border rounded-md border-green-400 focus:ring-2 focus:ring-green-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-5 py-2 rounded-md shadow-md hover:scale-[1.02] transition"
                >
                  Save Changes
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {/* ===== Footer ===== */}
      <footer className="bg-green-900/90 text-white py-6 text-center text-sm mt-auto">
        © {new Date().getFullYear()} Aurea Care | Pharmacy Portal
      </footer>
    </div>
  );
}
