// import express from "express";
// import RadiologyRequest from "../models/RadiologyRequest.js";
// import multer from "multer";
// import path from "path";
// import fs from "fs";

// const router = express.Router();

// // 🧾 Get all requests
// router.get("/requests", async (req, res) => {
//   try {
//     const requests = await RadiologyRequest.find()
//       .populate("patientId", "name age gender")
//       .populate("doctorId", "name specialisation");
//     res.json(requests);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch requests" });
//   }
// });

// // 🧾 Get single request by ID
// // router.get("/requests/:id", async (req, res) => {
// //   try {
// //     const request = await RadiologyRequest.findById(req.params.id)
// //       .populate("patientId", "name age gender")
// //       .populate("doctorId", "name specialisation");
// //     if (!request) return res.status(404).json({ error: "Request not found" });
// //     res.json(request);
// //   } catch (err) {
// //     res.status(500).json({ error: "Error fetching request" });
// //   }
// // });
// router.get("/requests/:id", async (req, res) => {
//   try {
//     const request = await RadiologyRequest.findById(req.params.id)
//       .populate("patientId", "name age gender")
//       .populate("doctorId", "name specialisation");

//     if (!request) return res.status(404).json({ error: "Request not found" });
//     res.json(request);
//   } catch (err) {
//     console.error("❌ Error fetching radiology request:", err);
//     res.status(500).json({ error: "Error fetching request" });
//   }
// });



// // 📤 Upload report file
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const dir = "uploads/radiology_reports";
//     if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });
// const upload = multer({ storage:storage });
// // ✅ Note the field name here:
// // router.post("/upload/:id", upload.single("resultFile"), async (req, res) => {
// //   try {
// //     console.log("File received:", req.file);
// //     if (!req.file) return res.status(400).json({ message: "No file uploaded" });

// //     // Example update in MongoDB
// //     const requestId = req.params.id;
// //     await RadiologyRequest.findByIdAndUpdate(requestId, {
// //       resultFile: `/uploads/radiology_reports/${req.file.filename}`,
// //     });

// //     res.status(200).json({ message: "Report uploaded successfully!" });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Upload failed", error: err.message });
// //   }
// // });


// export default router;
