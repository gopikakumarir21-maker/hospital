import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
  // Date string in YYYY-MM-DD (easier to query per-day)
  appointmentDate: { type: String, required: true },
  // e.g. "09:15 - 09:30"
  timeSlot: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.models.Appointment ||
  mongoose.model("Appointment", appointmentSchema);
