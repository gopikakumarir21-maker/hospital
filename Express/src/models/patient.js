import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  address: String,
  phone: String,
  loginId: { type: mongoose.Schema.Types.ObjectId, ref: "Login" }, // foreign key
});

export default mongoose.model("Patient", patientSchema);
