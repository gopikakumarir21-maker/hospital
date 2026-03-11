import express from "express";
import bcrypt from "bcryptjs";
import Radiology from "../models/radiology.js";
import Login from "../models/login.js";

const router = express.Router();

// 🧪 Register Radiology Center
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
      role: "radiology",
    });

    const radiology = await Radiology.create({
      name,
      email,
      contact,
      licenseNumber,
      loginId: login._id,
    });

    res.status(201).json({
      message: "Radiology Center registered successfully",
      radiology,
    });
  } catch (err) {
    console.error("❌ Error registering radiology:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 📋 Get All Radiology Centers
router.get("/", async (req, res) => {
  try {
    const radiologies = await Radiology.find().sort({ createdAt: -1 });
    res.json(radiologies);
  } catch (err) {
    console.error("Error fetching radiology centers:", err);
    res.status(500).json({ message: "Failed to fetch radiology centers" });
  }
});

// ❌ Delete Radiology Center
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const radiology = await Radiology.findById(id);
    if (!radiology) {
      return res.status(404).json({ message: "Radiology center not found" });
    }

    // Delete login and radiology record
    await Login.findByIdAndDelete(radiology.loginId);
    await Radiology.findByIdAndDelete(id);

    res.json({ message: "Radiology Center deleted successfully" });
  } catch (err) {
    console.error("Error deleting radiology center:", err);
    res.status(500).json({ message: "Failed to delete radiology center" });
  }
});



// 🧾 Get radiology profile by loginId
router.get("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const radiology = await Radiology.findOne({ loginId }).populate(
      "loginId",
      "email password"
    );
    if (!radiology) return res.status(404).json({ message: "Radiology not found" });
    res.json(radiology);
  } catch (err) {
    res.status(500).json({ message: "Error fetching radiology profile", error: err.message });
  }
});

// ✏️ Update radiology profile
router.put("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const { name, contact, licenseNumber, password } = req.body;

    const radiology = await Radiology.findOne({ loginId });
    if (!radiology) return res.status(404).json({ message: "Radiology not found" });

    radiology.name = name || radiology.name;
    radiology.contact = contact || radiology.contact;
    radiology.licenseNumber = licenseNumber || radiology.licenseNumber;
    await radiology.save();

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      await Login.findByIdAndUpdate(loginId, { password: hashed });
    }

    res.json({ message: "Profile updated successfully", radiology });
  } catch (err) {
    res.status(500).json({ message: "Error updating radiology profile", error: err.message });
  }
});

export default router;
