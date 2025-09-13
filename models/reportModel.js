const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    address: {
      state: String,
      city: String,
      zipcode: String,
    },
    description: String,
    location: {
      latitude: Number,
      longitude: Number,
    },
    department: String,
    user: {
      name: String,
      email: String,
    },
    img: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
