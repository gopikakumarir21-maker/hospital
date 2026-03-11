// backend/src/routes/doctorRoute.js
import express from "express";
import bcrypt from "bcryptjs";
import Doctor from "../models/doctor.js";
import Login from "../models/login.js";
import Appointment from "../models/patientappoinment.js";

const router = express.Router();



// POST /api/admin/doctor
router.post("/", async (req, res) => {
  try {
    const { name, email, password, specialisation, contact } = req.body;

    if (!name || !email || !password || !specialisation || !contact) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingLogin = await Login.findOne({ email });
    if (existingLogin) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const login = await Login.create({
      email,
      password: hashedPassword,
      role: "doctor",
    });

    const doctor = await Doctor.create({
      name,
      email,
      specialisation,
      contact,
      loginId: login._id,
    });

    res.status(201).json({ message: "Doctor registered successfully", doctor });
  } catch (error) {
    console.error("Error registering doctor:", error);
    res.status(500).json({ message: error.message });
  }
});

// 🧾 Get all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("loginId", "email role");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Error fetching doctors", error: err.message });
  }
});

// 🗑️ Delete doctor (and its login)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findById(id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Delete login record also
    await Login.findByIdAndDelete(doctor.loginId);
    await Doctor.findByIdAndDelete(id);

    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting doctor", error: err.message });
  }
});




// 🧑‍⚕️ Get doctor details by loginId
router.get("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const doctor = await Doctor.findOne({ loginId }).populate("loginId", "email password");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: "Error fetching doctor profile", error: err.message });
  }
});

// ✏️ Update doctor profile (including password)
router.put("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const { name, specialisation, contact, password } = req.body;

    const doctor = await Doctor.findOne({ loginId });
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    // Update doctor fields
    doctor.name = name || doctor.name;
    doctor.specialisation = specialisation || doctor.specialisation;
    doctor.contact = contact || doctor.contact;
    await doctor.save();

    // If password provided, update in Login collection
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      await Login.findByIdAndUpdate(loginId, { password: hashed });
    }

    res.json({ message: "Profile updated successfully", doctor });
  } catch (err) {
    res.status(500).json({ message: "Error updating profile", error: err.message });
  }
});




// Get all appointments for a specific doctor
router.get("/appointments/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;

    const doctor = await Doctor.findOne({ loginId });
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const appointments = await Appointment.find({ doctorId: doctor._id })
      .populate("patientId", "name age gender contact")
      .sort({ date: -1 });

    res.json(appointments); // ✅ should send array
  } catch (err) {
    console.error("❌ Fetch doctor appointments error:", err);
    res.status(500).json({ message: "Server error" });
  }
});









export default router;
