import express from "express";
import Appointment from "../models/patientappoinment.js";
import Patient from "../models/patient.js";
import Doctor from "../models/doctor.js"; // make sure this model exists

const router = express.Router();

/**
 * POST /api/appointment
 * Body: { doctorId, patientId (loginId), appointmentDate (YYYY-MM-DD), timeSlot }
 * Saves appointment with real patient._id and doctorId (objectId)
 */
router.post("/", async (req, res) => {
  try {
    const { doctorId, patientId, appointmentDate, timeSlot } = req.body;

    if (!doctorId || !patientId || !appointmentDate || !timeSlot) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // find patient by loginId
    const patient = await Patient.findOne({ loginId: patientId });
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    // ensure slot free
    const exist = await Appointment.findOne({ doctorId, appointmentDate, timeSlot });
    if (exist) return res.status(400).json({ message: "Slot already booked" });

    const appointment = await Appointment.create({
      doctorId,
      patientId: patient._id,
      appointmentDate,
      timeSlot,
    });

    return res.status(201).json({ message: "Appointment booked", appointment });
  } catch (err) {
    console.error("Appointment booking error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * GET /api/appointment/:doctorId/:date
 * Return booked slots for a doctor on a given date.
 * doctorId here must be doctor's ObjectId.
 */
router.get("/:doctorId/:date", async (req, res) => {
  try {
    const { doctorId, date } = req.params;
    const appointments = await Appointment.find({ doctorId, appointmentDate: date }).select("timeSlot patientId appointmentDate timeSlot").populate("patientId", "name contact age gender");
    return res.json(appointments);
  } catch (err) {
    console.error("Error fetching booked slots:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * GET /api/appointment/doctor/login/:doctorLoginId
 * Accepts doctor loginId (from localStorage). Finds doctor by loginId -> returns all appointments for that doctor (populated).
 * This route is helpful for doctor's dashboard where we have loginId (not objectId).
 */
router.get("/doctor/login/:doctorLoginId", async (req, res) => {
  try {
    const { doctorLoginId } = req.params;
    const doctor = await Doctor.findOne({ loginId: doctorLoginId });
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const appointments = await Appointment.find({ doctorId: doctor._id })
      .populate("patientId", "name age gender contact address")
      .sort({ appointmentDate: -1, timeSlot: 1 });

    return res.status(200).json(appointments);
  } catch (err) {
    console.error("Error fetching doctor appointments:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
