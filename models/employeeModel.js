const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  name: { type: String, required: true },
  phone: { type: String },
  desgisnation: { type: String },

  assignedReports: [{ type: mongoose.Schema.Types.ObjectId, ref: "Report" }],
});

module.exports = mongoose.model("Employee", employeeSchema);
