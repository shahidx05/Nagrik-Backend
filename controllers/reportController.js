const cloudinary = require("cloudinary").v2;
const Report = require("../models/reportModel");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

exports.addReport = async (req, res) => {
  try {
    const { state, city, zipcode, description, latitude, longitude, department, name, email } = req.body;
    let imgUrl = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imgUrl = result.secure_url;
    }

    const newReport = new Report({
      address: { state, city, zipcode },
      description,
      location: { latitude, longitude },
      department,
      user: { name, email },
      img: imgUrl,
    });

    await newReport.save();
    res.json(newReport);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params._id);
    if (!report) return res.status(404).json({ error: "Report not found" });
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
