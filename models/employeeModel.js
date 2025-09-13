const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  assignedReports: [{ type: mongoose.Schema.Types.ObjectId, ref: "Report" }],
});

module.exports = mongoose.model("Employee", employeeSchema);
