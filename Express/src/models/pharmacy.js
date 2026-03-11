import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    
    contact: { type: String, required: true },
    licenseNumber: { type: String, required: true, unique: true },
    loginId: { type: mongoose.Schema.Types.ObjectId, ref: "Login", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Pharmacy", pharmacySchema);