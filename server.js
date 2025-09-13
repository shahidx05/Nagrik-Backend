const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const reportRoutes = require("./routes/reportRoutes");
const departmentRoutes = require("./routes/departmentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect MongoDB
connectDB();

// Routes
app.use("/api/report", reportRoutes);
app.use("/api/department", departmentRoutes);

const Report = require("./models/reportModel");

// Homepage API → return 10 random reports
app.get("/api/homepage", async (req, res) => {
  try {
    const reports = await Report.aggregate([{ $sample: { size: 10 } }]);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
