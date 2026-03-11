import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "patient","doctor","pharmacy","radiology","lab"], default: "admin" },
});

export default mongoose.model("Login", loginSchema);
