import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import path from "path";
import { connectDB } from "../db.js";
import patientRoutes from "./patientRoutes.js";
import loginRoutes from "./loginRoutes.js";
import adminRoutes from "./adminRoutes.js";
import doctorRoute from "./doctorRoute.js";
import pharmacyRoute from "./pharmacyRoute.js";
import radiologyRoute from "./radiologyRoute.js";
import labRoute from "./labRoute.js";
import patientappoinmentRoutes from "./patientappoinment.js";
import doctornoteRoutes from "./doctornote.js";
import prescriptionRoutes from "./prescription.js";
import doctorleaveRoute from "./doctorleave.js";
import stockRoute from "./stockmedicine.js";
import labtestRoutes from "./labtest.js";
// import RadiologyRequestRoutes from "./radiologyrequest.js";
import Login from "../models/login.js";
import bcrypt from "bcryptjs";
// ❌ REMOVE THIS IMPORT - We don't need it
// import { connectToDatabase } from "../lib/mongodb.js";

dotenv.config();
const app = express();

// ✅ FIXED CORS
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ✅ SINGLE MONGO CONNECTION
await connectDB(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hospital_db");

// ✅ ROUTES
app.use("/api/patient", patientRoutes);
app.use("/api", loginRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/doctor", doctorRoute);
app.use("/api/pharmacy", pharmacyRoute);
app.use("/api/radiology", radiologyRoute);
app.use("/api/lab", labRoute);
app.use("/api/appointment", patientappoinmentRoutes);
app.use("/api/doctornote", doctornoteRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/leaveapply", doctorleaveRoute);
app.use("/api/pharmacy/stock", stockRoute);
app.use("/api/labtest", labtestRoutes);
// app.use("/api/doctornote/radiology", RadiologyRequestRoutes);

// ✅ HEALTH CHECK
app.get("/health", (_, res) => res.json({ ok: true }));

// ✅ TEST DISCHARGE SUMMARIES ENDPOINT
app.get("/api/test-discharge", async (req, res) => {
  try {
    const db = mongoose.connection.db;
    
    // Test connection by listing collections
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    res.status(200).json({ 
      message: 'Database connection successful',
      collections: collectionNames,
      dischargeSummariesCount: collections.some(c => c.name === 'dischargesummaries') 
        ? await db.collection('dischargesummaries').countDocuments() 
        : 0
    });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({ 
      message: 'Database connection failed',
      error: error.message 
    });
  }
});

// ✅ DEFAULT ADMIN CREATION
const createDefaultAdmin = async () => {
  try {
    const adminExists = await Login.findOne({ email: "admin@123" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("123", 10);
      await Login.create({
        email: "admin@123",
        password: hashedPassword,
        role: "admin",
      });
      console.log("👑 Default admin created: admin@123 / 123");
    } else {
      console.log("✅ Admin already exists");
    }
  } catch (err) {
    console.error("❌ Error creating admin:", err);
  }
};
createDefaultAdmin();

const port = process.env.PORT || 9000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));