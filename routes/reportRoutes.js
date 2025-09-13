const express = require("express");
const router = express.Router();
const { addReport, getReport } = require("../controllers/reportController");
const multer = require("multer");

// Upload config → save temporary file before Cloudinary upload
const upload = multer({ dest: "uploads/" });

// Add new report with image
router.post("/", upload.single("img"), addReport);

// Get report by ID
router.get("/:_id", getReport);

module.exports = router;
