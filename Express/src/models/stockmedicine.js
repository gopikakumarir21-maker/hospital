import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  pharmacyId: { type: String, required: true },
  requestedQuantity: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["Available", "Pending", "Approved"],
    default: "Available",
  },
});

export default mongoose.model("Medicine", medicineSchema);
