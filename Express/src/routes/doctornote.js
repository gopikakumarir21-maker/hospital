import express from "express";
import DoctorNote from "../models/doctornote.js";
import Appointment from "../models/patientappoinment.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import mongoose from "mongoose"; // ✅ Use mongoose directly
import { ObjectId } from "mongodb";

const router = express.Router();

// ✅ Ensure uploads folder exists
const uploadDir = "uploads/reports";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// 📌 POST — Add Doctor Note
router.post("/addnote", async (req, res) => {
  try {
    const { appointmentId, note, actions, pharmacyItems, labItems, radiologyItems } = req.body;

    if (!appointmentId || !note) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const appointment = await Appointment.findById(appointmentId)
      .populate("patientId")
      .populate("doctorId");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const doctorNote = await DoctorNote.create({
      appointmentId,
      doctorId: appointment.doctorId._id,
      patientId: appointment.patientId._id,
      note,
      actions,
      pharmacyItems,
      labTests: labItems,
      radiologyTests: radiologyItems,
      appointmentDate: appointment.appointmentDate,
      timeSlot: appointment.timeSlot,
    });

    res.status(201).json(doctorNote);
  } catch (error) {
    console.error("Error adding doctor note:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 GET — All Radiology Requests
router.get("/radiology/requests", async (req, res) => {
  try {
    const requests = await DoctorNote.find({ actions: "Radiology" })
      .populate("doctorId", "name specialisation")
      .populate("patientId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    console.error("Error fetching radiology requests:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 GET — Single Radiology Request by ID
router.get("/radiology/requests/:id", async (req, res) => {
  try {
    const request = await DoctorNote.findById(req.params.id)
      .populate("doctorId", "name specialisation")
      .populate("patientId", "name age gender");

    if (!request) return res.status(404).json({ error: "Request not found" });

    res.status(200).json(request);
  } catch (error) {
    console.error("❌ Error fetching single radiology request:", error);
    res.status(500).json({ error: "Error fetching request" });
  }
});

// 📌 GET — Radiology Reports by Patient ID
router.get("/radiology/reports/:patientId", async (req, res) => {
  try {
    const reports = await DoctorNote.find({
      patientId: req.params.patientId,
      actions: "Radiology",
    })
      .populate("doctorId", "name specialisation")
      .populate("patientId", "name age gender");

    if (!reports || reports.length === 0) {
      return res.status(404).json({ message: "No radiology reports found" });
    }

    res.status(200).json(reports);
  } catch (error) {
    console.error("❌ Error fetching radiology reports:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 PUT — Update Radiology Result
router.put("/radiology/report/:id", async (req, res) => {
  try {
    const { resultFile } = req.body;
    const note = await DoctorNote.findByIdAndUpdate(
      req.params.id,
      { resultFile },
      { new: true }
    );

    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json({ message: "Report uploaded successfully", note });
  } catch (error) {
    console.error("Error updating report:", error);
    res.status(500).json({ message: "Server error" });
  }
});



// ✅ POST — Upload Radiology Report File
router.post("/radiology/upload/:id", upload.single("reportFile"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const filePath = `/uploads/reports/${req.file.filename}`;

    const updated = await DoctorNote.findByIdAndUpdate(
      req.params.id,
      { resultFile: filePath },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Note not found" });

    res.json({ message: "Report uploaded successfully", file: filePath });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error uploading file" });
  }
});

// ✅ DISCHARGE SUMMARY APIs

// Helper function to get native MongoDB database from mongoose
const getDb = () => mongoose.connection.db;

// ✅ GET — All Discharge Summaries
router.get("/discharge-summaries", async (req, res) => {
  try {
    console.log('🔍 Fetching discharge summaries...');
    const db = getDb();
    
    if (!db) {
      return res.status(500).json({ message: 'Database not connected' });
    }

    const summaries = await db.collection('dischargesummaries')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    console.log(`📄 Found ${summaries.length} discharge summaries`);
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching discharge summaries:', error);
    res.status(500).json({ 
      message: 'Failed to fetch discharge summaries',
      error: error.message 
    });
  }
});

// ✅ GET — Discharge Summary by ID
router.get("/discharge-summaries/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid discharge summary ID' });
    }

    const db = getDb();
    const summary = await db.collection('dischargesummaries').findOne({ 
      _id: new ObjectId(id) 
    });
    
    if (!summary) {
      return res.status(404).json({ message: 'Discharge summary not found' });
    }
    
    res.status(200).json(summary);
  } catch (error) {
    console.error('❌ Error fetching discharge summary:', error);
    res.status(500).json({ 
      message: 'Failed to fetch discharge summary',
      error: error.message 
    });
  }
});

// ✅ POST — Save Discharge Summary
router.post("/save-discharge-summary", async (req, res) => {
  try {
    const summaryData = req.body;
    
    // Validation
    if (!summaryData.patient || !summaryData.doctor) {
      return res.status(400).json({ message: 'Patient name and doctor name are required' });
    }

    const db = getDb();
    
    const result = await db.collection('dischargesummaries').insertOne({
      ...summaryData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    console.log('✅ Discharge summary saved with ID:', result.insertedId);
    
    res.status(201).json({ 
      message: 'Discharge summary saved successfully', 
      id: result.insertedId
    });
  } catch (error) {
    console.error('❌ Error saving discharge summary:', error);
    res.status(500).json({ 
      message: 'Failed to save discharge summary',
      error: error.message 
    });
  }
});

// ✅ DELETE — Discharge Summary by ID
router.delete("/discharge-summaries/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid discharge summary ID' });
    }

    const db = getDb();
    
    const result = await db.collection('dischargesummaries').deleteOne({ 
      _id: new ObjectId(id) 
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Discharge summary not found' });
    }
    
    console.log('🗑️ Discharge summary deleted with ID:', id);
    
    res.status(200).json({ message: 'Discharge summary deleted successfully' });
  } catch (error) {
    console.error('❌ Error deleting discharge summary:', error);
    res.status(500).json({ 
      message: 'Failed to delete discharge summary',
      error: error.message 
    });
  }
});

// ✅ GET — Discharge Summaries by Patient ID
router.get("/discharge-summaries/patient/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const db = getDb();
    
    const summaries = await db.collection('dischargesummaries')
      .find({ patientId: patientId })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching patient discharge summaries:', error);
    res.status(500).json({ 
      message: 'Failed to fetch patient discharge summaries',
      error: error.message 
    });
  }
});

// ✅ GET — Discharge Summaries by Doctor
router.get("/discharge-summaries/doctor/:doctorName", async (req, res) => {
  try {
    const { doctorName } = req.params;
    
    const db = getDb();
    
    const summaries = await db.collection('dischargesummaries')
      .find({ doctor: doctorName })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching doctor discharge summaries:', error);
    res.status(500).json({ 
      message: 'Failed to fetch doctor discharge summaries',
      error: error.message 
    });
  }
});



// ✅ POST — Request Payment for Discharge Summary
router.post("/discharge-summaries/:id/request-payment", async (req, res) => {
  try {
    const { id } = req.params;
    const { patientName, amount, doctor } = req.body;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid discharge summary ID' });
    }

    const db = getDb();
    
    // Update payment status to "requested"
    const result = await db.collection('dischargesummaries').updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          paymentStatus: "requested",
          paymentRequestedAt: new Date().toISOString(),
          patientName,
          amount,
          doctor
        } 
      }
    );
    
    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: 'Discharge summary not found' });
    }
    
    console.log('💰 Payment requested for discharge summary:', id);
    
    res.status(200).json({ 
      message: 'Payment request sent successfully',
      paymentStatus: "requested"
    });
  } catch (error) {
    console.error('❌ Error requesting payment:', error);
    res.status(500).json({ 
      message: 'Failed to request payment',
      error: error.message 
    });
  }
});

// ✅ POST — Update Payment Status (when patient pays)
router.post("/discharge-summaries/:id/update-payment", async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentStatus, transactionId } = req.body;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid discharge summary ID' });
    }

    const db = getDb();
    
    const updateData = {
      paymentStatus,
      updatedAt: new Date().toISOString()
    };
    
    if (paymentStatus === "paid") {
      updateData.paidAt = new Date().toISOString();
      updateData.transactionId = transactionId;
    }
    
    const result = await db.collection('dischargesummaries').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    
    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: 'Discharge summary not found' });
    }
    
    console.log('💰 Payment status updated:', id, paymentStatus);
    
    res.status(200).json({ 
      message: 'Payment status updated successfully',
      paymentStatus 
    });
  } catch (error) {
    console.error('❌ Error updating payment status:', error);
    res.status(500).json({ 
      message: 'Failed to update payment status',
      error: error.message 
    });
  }
});

// ✅ GET — Discharge Summaries by Patient Name (for patient view)
router.get("/discharge-summaries/patient/:patientName", async (req, res) => {
  try {
    const { patientName } = req.params;
    
    const db = getDb();
    
    const summaries = await db.collection('dischargesummaries')
      .find({ patient: patientName })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching patient discharge summaries:', error);
    res.status(500).json({ 
      message: 'Failed to fetch patient discharge summaries',
      error: error.message 
    });
  }
});


// ✅ GET — Discharge Summaries by Patient ID
router.get("/discharge-summaries/patient/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const db = getDb();
    
    const summaries = await db.collection('dischargesummaries')
      .find({ patientId: patientId })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching patient discharge summaries:', error);
    res.status(500).json({ 
      message: 'Failed to fetch patient discharge summaries',
      error: error.message 
    });
  }
});

// ✅ GET — Doctor Notes by Patient ID
router.get("/patient/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;
    
    console.log('🔍 Fetching doctor notes for patient:', patientId);

    // Validate patientId
    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      return res.status(400).json({ message: 'Invalid patient ID' });
    }

    const doctorNotes = await DoctorNote.find({ patientId: patientId })
      .populate("doctorId", "name specialisation contact")
      .populate("patientId", "name age gender contact")
      .sort({ createdAt: -1 });

    console.log(`📋 Found ${doctorNotes.length} doctor notes for patient ${patientId}`);
    
    res.status(200).json(doctorNotes);
  } catch (error) {
    console.error('❌ Error fetching doctor notes:', error);
    res.status(500).json({ 
      message: 'Failed to fetch doctor notes',
      error: error.message 
    });
  }
});


// ✅ GET — Discharge Summaries by Patient ID (for patient view)
router.get("/discharge-summaries/patient/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;
    
    console.log('🔍 Fetching discharge summaries for patient:', patientId);

    // Validate patientId
    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      return res.status(400).json({ message: 'Invalid patient ID' });
    }

    const db = getDb();
    
    const summaries = await db.collection('dischargesummaries')
      .find({ patientId: patientId })
      .sort({ createdAt: -1 })
      .toArray();

    console.log(`📄 Found ${summaries.length} discharge summaries for patient ${patientId}`);
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching patient discharge summaries:', error);
    res.status(500).json({ 
      message: 'Failed to fetch patient discharge summaries',
      error: error.message 
    });
  }
});

// ✅ GET — Discharge Summaries by Patient Name (alternative)
router.get("/discharge-summaries/patient-name/:patientName", async (req, res) => {
  try {
    const { patientName } = req.params;
    
    console.log('🔍 Fetching discharge summaries for patient name:', patientName);

    const db = getDb();
    
    const summaries = await db.collection('dischargesummaries')
      .find({ patient: new RegExp(patientName, 'i') }) // Case insensitive search
      .sort({ createdAt: -1 })
      .toArray();

    console.log(`📄 Found ${summaries.length} discharge summaries for patient name ${patientName}`);
    
    res.status(200).json(summaries);
  } catch (error) {
    console.error('❌ Error fetching discharge summaries by name:', error);
    res.status(500).json({ 
      message: 'Failed to fetch discharge summaries',
      error: error.message 
    });
  }
});

export default router;