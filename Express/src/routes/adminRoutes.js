import express from "express";
import { verifyAdmin } from "../utils/authMiddleware.js";
import Doctor from "../models/doctor.js";
import Radiology from "../models/radiology.js";
import Pharmacy from "../models/pharmacy.js";
import Lab from "../models/lab.js";
import Patient from "../models/patient.js";

const router = express.Router();

// 🧑‍⚕️ Register Doctor
router.post("/doctor", verifyAdmin, async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.json({ message: "Doctor registered successfully", doctor });
  } catch (err) {
    res.status(500).json({ message: "Error registering doctor", error: err.message });
  }
});

// 🧪 Register Radiology
router.post("/radiology", verifyAdmin, async (req, res) => {
  try {
    const radiology = await Radiology.create(req.body);
    res.json({ message: "Radiology registered successfully", radiology });
  } catch (err) {
    res.status(500).json({ message: "Error registering radiology", error: err.message });
  }
});

// 💊 Register Pharmacy
router.post("/pharmacy", verifyAdmin, async (req, res) => {
  try {
    const pharmacy = await Pharmacy.create(req.body);
    res.json({ message: "Pharmacy registered successfully", pharmacy });
  } catch (err) {
    res.status(500).json({ message: "Error registering pharmacy", error: err.message });
  }
});

// 🔬 Register Lab
router.post("/lab", verifyAdmin, async (req, res) => {
  try {
    const lab = await Lab.create(req.body);
    res.json({ message: "Lab registered successfully", lab });
  } catch (err) {
    res.status(500).json({ message: "Error registering lab", error: err.message });
  }
});

// 👩‍🦽 View all Patient Registrations
router.get("/patients", verifyAdmin, async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching patients", error: err.message });
  }
});

export default router;
