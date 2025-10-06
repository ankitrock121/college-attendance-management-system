const express = require("express");
const {
  getStudentAttendanceController,
  getSubjectAttendanceController,
  markAttendanceController,
  deleteAttendanceController,
  getAttendanceSummaryController,
} = require("../controllers/attendance.controller");
const auth = require("../middlewares/auth.middleware");
const router = express.Router();

// Get attendance for a student (with optional date range)
router.get("/student/:studentId", auth, getStudentAttendanceController);

// Get attendance summary/stats for a student
router.get("/student/:studentId/summary", auth, getAttendanceSummaryController);

// Get attendance for a subject/class
router.get("/subject/:subjectId", auth, getSubjectAttendanceController);

// Mark attendance (single or bulk)
router.post("/", auth, markAttendanceController);

// Delete attendance record
router.delete("/:id", auth, deleteAttendanceController);

module.exports = router;
