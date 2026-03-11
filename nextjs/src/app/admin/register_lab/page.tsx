"use client";
import { useState, useEffect } from "react";

export default function RegisterLab() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    address: "",
  });
  const [labs, setLabs] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const fetchLabs = async () => {
    const res = await fetch("/api/lab");
    const data = await res.json();
    setLabs(data);
  };

  useEffect(() => {
    fetchLabs();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/lab", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Lab registered!");
      setForm({ name: "", email: "", password: "", contact: "", address: "" });
      fetchLabs();
    } else setMessage(data.message || "Error registering lab");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lab?")) return;
    await fetch(`/api/lab/${id}`, { method: "DELETE" });
    fetchLabs();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-800 mb-4">🧪 Register Lab</h1>

      {message && <p className="text-sm mb-3 text-green-700 font-medium">{message}</p>}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow-md mb-6"
      >
        <input name="name" value={form.name} onChange={handleChange} placeholder="Lab Name" required className="border p-2 rounded-md" />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required className="border p-2 rounded-md" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required className="border p-2 rounded-md" />
        <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact Number" required className="border p-2 rounded-md" />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Address" required className="border p-2 rounded-md" />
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
              <th className="p-3 text-left">Address</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {labs.map((lab) => (
              <tr key={lab._id} className="border-t hover:bg-blue-50">
                <td className="p-3">{lab.name}</td>
                <td className="p-3">{lab.email}</td>
                <td className="p-3">{lab.contact}</td>
                <td className="p-3">{lab.address}</td>
                <td className="p-3 text-center">
                  <button onClick={() => handleDelete(lab._id)} className="text-red-600 hover:text-red-800">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {labs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No labs registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
