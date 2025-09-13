const Employee = require("../models/employeeModel");
const jwt = require("jsonwebtoken");
const Report = require("../models/reportModel");

exports.register = async (req, res) => {
    try {
        const { username, email, password, name, phone, designation } = req.body;

        const existing = await Employee.findOne({ $or: [{ username }, { email }] });
        if (existing) {
            return res.status(400).json({ error: "Username or Email already exists" });
        }

        const newEmployee = await Employee.create({
            username,
            email,
            password, // ideally hash the password before saving
            name,
            phone,
            designation
        });

        const token = jwt.sign(
            { id: newEmployee._id, role: "employee" },
            process.env.JWT_SECRET,
            { expiresIn: "3h" }
        );


        res.status(201).json({
            message: "Employee created successfully",
            employee: newEmployee,
            token
        });
    } catch (err) {
        res.status(500).json({ error: "Server error", details: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const employee = await Employee.findOne({ username });
        if (!employee) return res.status(400).json({ error: "Employee not found" });

        // Compare plain text password
        if (password !== employee.password) return res.status(400).json({ error: "Wrong password" });

        const token = jwt.sign(
            { id: employee._id, role: "employee" },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ message: "Login successful", employee, token });
    } catch (err) {
        res.status(500).json({ error: "Server error", details: err.message });
    }
};

exports.profile = async (req, res) => {
    try {
        const employee = await Employee.findById(req.user.id)
            .select("-password -__v") // remove password & mongoose version key
            .populate("assignedReports");

        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }

        res.json({
            username: employee.username,
            name: employee.name,
            email: employee.email,
            desgisnation: employee.desgisnation,
            reports: employee.assignedReports,
            createdAt: employee.createdAt,
        });
    } catch (err) {
        res.status(500).json({ error: "Server error", details: err.message });
    }
};



exports.getEmployeeReports = async (req, res) => {
    try {
        const employeeId = req.user.id;

        const employee = await Employee.findById(employeeId).populate("assignedReports");
        if (!employee) return res.status(404).json({ error: "Employee not found" });

        res.json(employee.assignedReports);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
