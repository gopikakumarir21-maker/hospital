import express from "express";
import LabTest from "../models/labTest.js";
import Doctor from "../models/doctor.js";
import Patient from "../models/patient.js";

const router = express.Router();

// 🧾 Doctor sends lab test request
router.post("/add", async (req, res) => {
  try {
    const { appointmentId, doctorId, patientId, tests, note } = req.body;

    const labTest = await LabTest.create({
      appointmentId,
      doctorId,
      patientId,
      tests,
      note,
      status: "Pending",
    });

    res.status(201).json({ message: "Lab test request added", labTest });
  } catch (err) {
    console.error("❌ Error creating lab test:", err);
    res.status(500).json({ message: "Error creating lab test" });
  }
});

// 🧪 Get all lab tests for lab dashboard
router.get("/", async (req, res) => {
  try {
    const labTests = await LabTest.find()
      .populate("doctorId", "name")
      .populate("patientId", "name");
    res.json(labTests);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch lab tests" });
  }
});

// 🧾 Update lab test result
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { resultFile } = req.body;
    const labTest = await LabTest.findById(id);
    if (!labTest) return res.status(404).json({ message: "Test not found" });

    labTest.status = "Completed";
    labTest.resultFile = resultFile;
    labTest.completedAt = new Date();
    await labTest.save();

    res.json({ message: "✅ Test marked as completed", labTest });
  } catch (err) {
    res.status(500).json({ message: "Failed to update test result" });
  }
});

export default router;
