import express from "express";
import DoctorNote from "../models/doctornote.js";
import DispensedPrescription from "../models/dispensedPrescription.js";

const router = express.Router();

// ✅ Fetch all prescriptions needing pharmacy
// ✅ Fetch all prescriptions needing pharmacy, include dispense status
router.get("/prescriptions", async (req, res) => {
  try {
    const prescriptions = await DoctorNote.find({
      actions: { $in: ["Pharmacy"] },
    })
      .populate("doctorId", "name specialisation contact")
      .populate("patientId", "name age gender contact address")
      .lean();

    // Fetch all dispensed prescriptions
    const dispensedList = await DispensedPrescription.find().lean();

    // Merge dispense info into DoctorNotes
    const merged = prescriptions.map((p) => {
      const dispensed = dispensedList.find(
        (d) => d.prescriptionId.toString() === p._id.toString()
      );

      return {
        ...p,
        isDispensed: !!dispensed,
        dispensedReport: dispensed
          ? {
              medicines: dispensed.medicines,
              totalAmount: dispensed.totalAmount,
              dispensedAt: dispensed.dispensedAt,
            }
          : null,
      };
    });

    res.status(200).json(merged);
  } catch (err) {
    console.error("Error fetching prescriptions:", err);
    res.status(500).json({ message: "Error fetching prescriptions" });
  }
});

// ✅ Save dispensed medicine info
router.post("/dispense", async (req, res) => {
  try {
    const { prescriptionId, doctorId, patientId, medicines } = req.body;
    const totalAmount = medicines.reduce(
      (sum, m) => sum + (m.price || 0) * (m.quantity || 1),
      0
    );

    const dispensed = new DispensedPrescription({
      prescriptionId,
      doctorId,
      patientId,
      medicines,
      totalAmount,
    });

    await dispensed.save();
    res.status(201).json({ message: "Dispensed saved successfully", dispensed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving dispensed data" });
  }
});

// ✅ Get pharmacy report by patient ID
// ✅ Get pharmacy report by patient ID
router.get("/reports/pharmacy/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;

    const reports = await DispensedPrescription.find({ patientId })
      .populate("doctorId", "name specialisation contact")
      .populate("patientId", "name age gender contact address");

    if (!reports || reports.length === 0) {
      return res.status(404).json({ message: "No reports found" });
    }

    res.status(200).json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching pharmacy reports" });
  }
});







export default router;
