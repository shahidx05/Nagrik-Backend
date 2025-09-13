const cloudinary = require("cloudinary").v2;
const Report = require("../models/reportModel");
const Employee = require("../models/employeeModel"); // Import Employee model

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

        // Create the report
        const newReport = new Report({
            address: { state, city, zipcode },
            description,
            location: { latitude, longitude },
            department,
            user: { name, email },
            img: imgUrl,
        });

        // Get all employees
        const employees = await Employee.find();
        if (employees.length > 0) {
            // Pick a random employee
            const randomIndex = Math.floor(Math.random() * employees.length);
            const randomEmployee = employees[randomIndex];

            // Assign report to employee
            newReport.assignedTo = randomEmployee._id;
            randomEmployee.assignedReports.push(newReport._id);

            // Save both
            await newReport.save();
            await randomEmployee.save();
        } else {
            // Save report even if no employee exists
            await newReport.save();
        }

        res.status(201).json({ message: "Report created and assigned", report: newReport });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getReport = async (req, res) => {
    try {
        const report = await Report.findById(req.params._id).populate("assignedTo", "username name email");
        if (!report) return res.status(404).json({ error: "Report not found" });
        res.json(report);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
