import mongoose from "mongoose";

const radiologyRequestSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  radiologyTests: [String],
  resultFile: { type: String, default: "" },
});

export default mongoose.model("RadiologyRequest", radiologyRequestSchema);
