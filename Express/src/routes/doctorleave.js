import express from "express";
import DoctorLeave from "../models/doctorleave.js";
import Doctor from "../models/doctor.js";
import Login from "../models/login.js";

const router = express.Router();

// 📅 Apply Leave
router.post("/leave/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params; // ✅ FIXED
    const { fromDate, toDate, reason } = req.body;

    console.log("🩺 Leave apply request:", { loginId, fromDate, toDate, reason });

    // ✅ find the doctor using loginId
    const doctor = await Doctor.findOne({ loginId });
    if (!doctor) {
      console.log("❌ Doctor not found for this login");
      return res.status(404).json({ message: "Doctor not found for this login" });
    }

    // ✅ create and save leave
    const leave = new DoctorLeave({
      doctorId: doctor._id, // ✅ FIXED
      fromDate,
      toDate,
      reason,
      status: "Pending",
    });

    await leave.save();
    console.log("✅ Leave applied successfully:", leave);
    res.json({ message: "Leave applied successfully", leave });
  } catch (err) {
    console.error("❌ Error applying leave:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});



// 📋 Get All Leaves for a Doctor
router.get("/view/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;

    // ✅ Find doctor by loginId
    const doctor = await Doctor.findOne({ loginId });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // ✅ Fetch all leaves for that doctor
    const leaves = await DoctorLeave.find({ doctorId: doctor._id })
      .populate("doctorId", "name")
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (err) {
    console.error("Error fetching doctor leaves:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


// ✅ Get all leave requests (for admin)
router.get("/all", async (req, res) => {
  try {
    const leaves = await DoctorLeave.find()
      .populate("doctorId", "name email contact")
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    console.error("Error fetching all leaves:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Approve leave
router.put("/approve/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await DoctorLeave.findByIdAndUpdate(
      id,
      { status: "Approved" },
      { new: true }
    );
    if (!leave) return res.status(404).json({ message: "Leave not found" });
    res.json({ message: "Leave approved successfully", leave });
  } catch (err) {
    console.error("Error approving leave:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Reject leave
router.put("/reject/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await DoctorLeave.findByIdAndUpdate(
      id,
      { status: "Rejected" },
      { new: true }
    );
    if (!leave) return res.status(404).json({ message: "Leave not found" });
    res.json({ message: "Leave rejected successfully", leave });
  } catch (err) {
    console.error("Error rejecting leave:", err);
    res.status(500).json({ message: "Server error" });
  }
});



export default router;
