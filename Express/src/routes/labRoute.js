// backend/src/routes/labRoute.js
import express from "express";
import bcrypt from "bcryptjs";
import Lab from "../models/lab.js";
import Login from "../models/login.js";

const router = express.Router();

// 🧪 Register Lab
router.post("/", async (req, res) => {
  try {
    const { name, email, password, contact, address } = req.body;

    if (!name || !email || !password || !contact || !address) {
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
      role: "lab",
    });

    const lab = await Lab.create({
      name,
      email,
      contact,
      address,
      loginId: login._id,
    });

    res.status(201).json({ message: "Lab registered successfully", lab });
  } catch (err) {
    console.error("❌ Error registering lab:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 🧾 Get all labs
router.get("/", async (req, res) => {
  try {
    const labs = await Lab.find().sort({ createdAt: -1 });
    res.json(labs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch labs" });
  }
});

// 🗑️ Delete a lab
router.delete("/:id", async (req, res) => {
  try {
    const lab = await Lab.findById(req.params.id);
    if (!lab) return res.status(404).json({ message: "Lab not found" });

    // Delete linked login too
    await Login.findByIdAndDelete(lab.loginId);
    await Lab.findByIdAndDelete(req.params.id);

    res.json({ message: "Lab deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting lab" });
  }
});

// 🧾 Get lab profile by loginId
router.get("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const lab = await Lab.findOne({ loginId }).populate("loginId", "email password");
    if (!lab) return res.status(404).json({ message: "Lab not found" });
    res.json(lab);
  } catch (err) {
    res.status(500).json({ message: "Error fetching lab profile", error: err.message });
  }
});

// ✏️ Update lab profile
router.put("/profile/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const { name, contact, address, password } = req.body;

    const lab = await Lab.findOne({ loginId });
    if (!lab) return res.status(404).json({ message: "Lab not found" });

    lab.name = name || lab.name;
    lab.contact = contact || lab.contact;
    lab.address = address || lab.address;
    await lab.save();

    if (password && password.trim() !== "") {
      const hashed = await bcrypt.hash(password, 10);
      await Login.findByIdAndUpdate(loginId, { password: hashed });
    }

    res.json({ message: "Profile updated successfully", lab });
  } catch (err) {
    res.status(500).json({ message: "Error updating lab profile", error: err.message });
  }
});








export default router;
