"use client";
import { useState, useEffect } from "react";

export default function RegisterDoctor() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specialisation: "",
    contact: "",
  });
  const [doctors, setDoctors] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const specialisations = [
    "Cardiology",
    "Gynacology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Vaccination",
  ];

  const fetchDoctors = async () => {
    const res = await fetch("/api/doctor");
    const data = await res.json();
    setDoctors(data);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/doctor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Doctor registered!");
      fetchDoctors();
    } else setMessage(data.message);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this doctor?")) return;
    await fetch(`/api/doctor/${id}`, { method: "DELETE" });
    fetchDoctors();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-800 mb-4">👩‍⚕️ Register Doctor</h1>

      {message && (
        <p className="text-sm mb-3 text-green-700 font-medium">{message}</p>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow-md mb-6"
      >
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" required className="border p-2 rounded-md" />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required className="border p-2 rounded-md" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required className="border p-2 rounded-md" />
        <select name="specialisation" value={form.specialisation} onChange={handleChange} required className="border p-2 rounded-md bg-white">
          <option value="">Select Specialisation</option>
          {specialisations.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact" required className="border p-2 rounded-md" />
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
              <th className="p-3 text-left">Specialisation</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d._id} className="border-t hover:bg-blue-50">
                <td className="p-3">{d.name}</td>
                <td className="p-3">{d.email}</td>
                <td className="p-3">{d.specialisation}</td>
                <td className="p-3">{d.contact}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(d._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {doctors.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No doctors registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
