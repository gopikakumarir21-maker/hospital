import express from "express";
import Pharmacy from "../models/pharmacy.js";
import Medicine from "../models/stockmedicine.js"; // new model

const router = express.Router();

/* ===========================================================
   ✅ PHARMACY STOCK MANAGEMENT ROUTES
   Base Path: /api/pharmacy/stock
=========================================================== */

/* ============================================
   📦 Get all medicines for a specific pharmacy
   GET /api/pharmacy/stock/:loginId
============================================ */
router.get("/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const meds = await Medicine.find({ pharmacyId: loginId });
    res.json(meds);
  } catch (err) {
    console.error("Error fetching pharmacy stock:", err);
    res.status(500).json({ message: "Server error while fetching stock" });
  }
});

/* ============================================
   ➕ Add new medicine to a pharmacy's stock
   POST /api/pharmacy/stock/:loginId
============================================ */
router.post("/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const { name, quantity } = req.body;

    const existingMed = await Medicine.findOne({ name, pharmacyId: loginId });
    if (existingMed)
      return res.status(400).json({ message: "Medicine already exists" });

    const med = new Medicine({ name, quantity, pharmacyId: loginId });
    await med.save();

    res.json(med);
  } catch (err) {
    console.error("Error adding medicine:", err);
    res.status(500).json({ message: "Error adding medicine" });
  }
});

/* ============================================
   ✏️ Update entire stock (bulk update)
   PUT /api/pharmacy/stock/:loginId
============================================ */
router.put("/:loginId", async (req, res) => {
  try {
    const { loginId } = req.params;
    const updates = req.body; // array of medicines

    for (const med of updates) {
      await Medicine.findByIdAndUpdate(med._id, { quantity: med.quantity });
    }

    res.json({ message: "Stock updated successfully" });
  } catch (err) {
    console.error("Error updating stock:", err);
    res.status(500).json({ message: "Error updating stock" });
  }
});

/* ============================================
   📤 Request additional stock (pharmacy → admin)
   POST /api/pharmacy/stock/request/:medicineId
============================================ */
router.post("/request/:medicineId", async (req, res) => {
  try {
    const { medicineId } = req.params;
    const { requestedQuantity } = req.body;

    const med = await Medicine.findByIdAndUpdate(
      medicineId,
      { requestedQuantity, status: "Pending" },
      { new: true }
    );

    if (!med) return res.status(404).json({ message: "Medicine not found" });

    res.json({ message: "Stock request submitted", med });
  } catch (err) {
    console.error("Error requesting stock:", err);
    res.status(500).json({ message: "Error requesting stock" });
  }
});

/* ============================================
   ✅ Approve stock request (Admin)
   PUT /api/pharmacy/stock/approve/:medicineId
============================================ */
router.put("/approve/:medicineId", async (req, res) => {
  try {
    const { medicineId } = req.params;
    const med = await Medicine.findById(medicineId);

    if (!med) return res.status(404).json({ message: "Medicine not found" });

    med.quantity += med.requestedQuantity || 0;
    med.requestedQuantity = 0;
    med.status = "Approved";
    await med.save();

    res.json({ message: "Stock approved successfully", med });
  } catch (err) {
    console.error("Error approving stock:", err);
    res.status(500).json({ message: "Error approving stock" });
  }
});

/* ============================================
   ❌ Reject stock request (Admin)
   PUT /api/pharmacy/stock/reject/:medicineId
============================================ */
router.put("/reject/:medicineId", async (req, res) => {
  try {
    const { medicineId } = req.params;
    const med = await Medicine.findById(medicineId);

    if (!med) return res.status(404).json({ message: "Medicine not found" });

    med.status = "Rejected";
    med.requestedQuantity = 0;
    await med.save();

    res.json({ message: "Stock request rejected", med });
  } catch (err) {
    console.error("Error rejecting stock:", err);
    res.status(500).json({ message: "Error rejecting stock" });
  }
});

/* ============================================
   🧾 Get all pending stock requests (Admin view)
   GET /api/pharmacy/stock/requests/all
============================================ */
router.get("/requests/all", async (req, res) => {
  try {
    const pending = await Medicine.find({ status: "Pending" });
    res.json(pending);
  } catch (err) {
    console.error("Error fetching stock requests:", err);
    res.status(500).json({ message: "Error fetching requests" });
  }
});

export default router;
