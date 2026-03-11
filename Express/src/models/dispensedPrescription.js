import mongoose from "mongoose";

const dispensedSchema = new mongoose.Schema({
  prescriptionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DoctorNote",
    required: true,
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  medicines: [
    {
      name: String,
      morning: Boolean,
      noon: Boolean,
      night: Boolean,
      beforeFood: Boolean,
      afterFood: Boolean,
      price: Number,
      quantity: Number,
    },
  ],
  totalAmount: Number,
  dispensedAt: { type: Date, default: Date.now },
});

export default mongoose.model("DispensedPrescription", dispensedSchema);
