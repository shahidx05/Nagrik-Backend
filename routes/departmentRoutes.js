const express = require("express");
const { register, login, profile ,getEmployeeReports } = require("../controllers/departmentController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, profile );
router.get("/profile/reports", authMiddleware, getEmployeeReports);

module.exports = router;
