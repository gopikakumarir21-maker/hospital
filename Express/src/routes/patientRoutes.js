import express from "express";
import bcrypt from "bcryptjs";
import Patient from "../models/patient.js";
import Login from "../models/login.js";

const router = express.Router();

// 🧍 Register Patient
router.post("/register", async (req, res) => {
  try {
    const { name, age, gender, address, phone, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "Name, email, and password required" });

    const existing = await Login.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const login = await Login.create({
      email,
      password: hashedPassword,
      role: "patient",
    });

    const patient = await Patient.create({
      name,
      age,
      gender,
      address,
      phone,
      email,
      loginId: login._id,
    });

    res.status(201).json({ message: "Patient registered successfully", patient });
  } catch (err) {
    console.error("❌ Patient Register Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 🧾 Get All Patients
router.get("/", async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching patients", error: err.message });
  }
});

// ❌ Delete Patient
router.delete("/:id", async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient)
      return res.status(404).json({ message: "Patient not found" });

    await Login.findByIdAndDelete(patient.loginId);
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting patient", error: err.message });
  }
});

export default router;
