"use client";
import { useState, useEffect } from "react";

export default function RegisterRadiology() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    licenseNumber: "",
  });
  const [radiologies, setRadiologies] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const fetchRadiologies = async () => {
    const res = await fetch("/api/radiology");
    const data = await res.json();
    setRadiologies(data);
  };

  useEffect(() => {
    fetchRadiologies();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/radiology", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Radiology Center registered!");
      setForm({ name: "", email: "", password: "", contact: "", licenseNumber: "" });
      fetchRadiologies();
    } else setMessage(data.message);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this radiology center?")) return;
    await fetch(`/api/radiology/${id}`, { method: "DELETE" });
    fetchRadiologies();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-800 mb-4">🩻 Register Radiology Center</h1>

      {message && <p className="text-sm mb-3 text-green-700 font-medium">{message}</p>}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow-md mb-6"
      >
        <input name="name" value={form.name} onChange={handleChange} placeholder="Center Name" required className="border p-2 rounded-md" />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required className="border p-2 rounded-md" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required className="border p-2 rounded-md" />
        <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact Number" required className="border p-2 rounded-md" />
        <input name="licenseNumber" value={form.licenseNumber} onChange={handleChange} placeholder="License Number" required className="border p-2 rounded-md" />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all col-span-full">
          Register
        </button>
      </form>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-blue-50 text-blue-800">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-left">License</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {radiologies.map((r) => (
              <tr key={r._id} className="border-t hover:bg-blue-50">
                <td className="p-3">{r.name}</td>
                <td className="p-3">{r.email}</td>
                <td className="p-3">{r.contact}</td>
                <td className="p-3">{r.licenseNumber}</td>
                <td className="p-3 text-center">
                  <button onClick={() => handleDelete(r._id)} className="text-red-600 hover:text-red-800">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {radiologies.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No radiology centers registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
