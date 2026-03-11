import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  specialisation: { type: String, required: true },
  contact: { type: String, required: true },
  loginId: { type: mongoose.Schema.Types.ObjectId, ref: "Login", required: true },
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
