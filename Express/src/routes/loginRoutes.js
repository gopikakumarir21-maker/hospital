import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Login from "../models/login.js";
import Patient from "../models/patient.js"; // import patient model

const router = express.Router();

// ✅ Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Check if user exists
    const user = await Login.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // ✅ Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    // ✅ Create JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      "secret123", // ⚠️ use process.env.JWT_SECRET in production
      { expiresIn: "1d" }
    );

    // ✅ Handle role-specific data
    let patientName = "";
    let patientId = null;

    if (user.role === "patient") {
      const patient = await Patient.findOne({ loginId: user._id });
      if (patient) {
        patientName = patient.name;
        patientId = patient._id; // ✅ add patientId
      }
    }

    // ✅ Return response
    res.json({
      message: "Login successful",
      token,
      role: user.role,
      loginId: user._id,
      patientName,
      patientId, // ✅ now defined
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
