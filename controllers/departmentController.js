const Employee = require("../models/employeeModel");
const Report = require("../models/reportModel");

exports.getEmployeeReports = async (req, res) => {
  try {
    const username = req.params.username;
    const employee = await Employee.findOne({ username }).populate("assignedReports");
    if (!employee) return res.status(404).json({ error: "Employee not found" });

    res.json(employee.assignedReports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
