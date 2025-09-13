const express = require("express");
const router = express.Router();
const { getEmployeeReports } = require("../controllers/departmentController");

// Get all reports assigned to an employee
router.get("/:username", getEmployeeReports);

module.exports = router;
