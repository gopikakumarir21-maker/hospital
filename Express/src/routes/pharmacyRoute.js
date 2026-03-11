// backend/src/routes/pharmacyRoute.js
import express from "express";
import bcrypt from "bcryptjs";
import Pharmacy from "../models/pharmacy.js";
import Login from "../models/login.js";

const router = express.Router();

// 💊 Register Pharmacy
router.post("/", async (req, res) => {
  try {
    const { name, email, password, contact, licenseNumber } = req.body;

    if (!name || !email || !password || !contact || !licenseNumber) {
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
      role: "pharmacy",
    });

    const pharmacy = await Pharmacy.create({
      name,
      email,
      contact,
      licenseNumber,
      loginId: login._id,
    });

    res.status(201).json({
      message: "Pharmacy registered successfully",
      pharmacy,
    });
  } catch (err) {
    console.error("❌ Error registering pharmacy:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 📋 Get all pharmacies
router.get("/", async (req, res) => {
  try {
    const pharmacies = await Pharmacy.find().sort({ createdAt: -1 });
    res.json(pharmacies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch pharmacies" });
  }
});

// 🗑️ Delete a pharmacy
router.delete("/:id", async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    if (!pharmacy) return res.status(404).json({ message: "Pharmacy not found" });

    // Delete linked login
    await Login.findByIdAndDelete(pharmacy.loginId);
    await Pharmacy.findByIdAndDelete(req.params.id);

    res.json({ message: "Pharmacy deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting pharmacy", error: err.message });
  }
});

// 🧾 Get pharmacy profile by loginId
router.get("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const pharmacy = await Pharmacy.findOne({ loginId }).populate("loginId", "email password");
    if (!pharmacy) return res.status(404).json({ message: "Pharmacy not found" });
    res.json(pharmacy);
  } catch (err) {
    res.status(500).json({ message: "Error fetching pharmacy profile", error: err.message });
  }
});

// ✏️ Update pharmacy profile
router.put("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const { name, contact, licenseNumber, password } = req.body;

    const pharmacy = await Pharmacy.findOne({ loginId });
    if (!pharmacy) return res.status(404).json({ message: "Pharmacy not found" });

    pharmacy.name = name || pharmacy.name;
    pharmacy.contact = contact || pharmacy.contact;
    pharmacy.licenseNumber = licenseNumber || pharmacy.licenseNumber;
    await pharmacy.save();

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      await Login.findByIdAndUpdate(loginId, { password: hashed });
    }

    res.json({ message: "Profile updated successfully", pharmacy });
  } catch (err) {
    res.status(500).json({ message: "Error updating pharmacy profile", error: err.message });
  }
});


export default router;
