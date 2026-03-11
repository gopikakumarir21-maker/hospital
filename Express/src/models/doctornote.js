import mongoose from "mongoose";

const doctorNoteSchema = new mongoose.Schema(
  {
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    note: { type: String, required: true },
    actions: [{ type: String, enum: ["Pharmacy", "Lab", "Radiology"] }],
    pharmacyItems: [String],
    labTests: [String],
    radiologyTests: [String],
    resultFile: { type: String },
  },
  { timestamps: true }
);

const DoctorNote =
  mongoose.models.DoctorNote || mongoose.model("DoctorNote", doctorNoteSchema);

 

export default DoctorNote;
