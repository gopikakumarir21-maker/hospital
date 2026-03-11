import express from "express";
import DoctorNote from "../models/doctornote.js";

const router = express.Router();

// 📌 GET — Fetch all lab test requests
router.get("/", async (req, res) => {
  try {
    const labRequests = await DoctorNote.find({ actions: "Lab" })
      .populate("doctorId", "name")
      .populate("patientId", "name")
      .sort({ createdAt: -1 });

    // Convert to a simpler structure
    const formatted = labRequests.map(req => ({
      _id: req._id,
      doctorId: req.doctorId,
      patientId: req.patientId,
      tests: req.labTests,
      status: req.resultFile ? "Completed" : "Pending",
      resultFile: req.resultFile || "",
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching lab requests:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 PUT — Update lab result
router.put("/:id", async (req, res) => {
  try {
    const { resultFile } = req.body;
    const note = await DoctorNote.findByIdAndUpdate(
      req.params.id,
      { resultFile },
      { new: true }
    );

    res.json(note);
  } catch (err) {
    console.error("Error updating lab result:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 GET — Fetch lab reports by patient
router.get("/patient/:patientId", async (req, res) => {
  try {
    const reports = await DoctorNote.find({
      patientId: req.params.patientId,
      actions: "Lab",
      resultFile: { $exists: true, $ne: "" },
    })
      .populate("doctorId", "name")
      .populate("patientId", "name");

    if (!reports.length) {
      return res.status(200).json([]);
    }

    const formatted = reports.map(r => ({
      _id: r._id,
      doctor: r.doctorId?.name,
      patient: r.patientId?.name,
      tests: r.labTests,
      result: r.resultFile,
      createdAt: r.createdAt,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching lab report:", err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
