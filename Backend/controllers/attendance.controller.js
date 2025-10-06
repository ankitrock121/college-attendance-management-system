const Attendance = require("../models/attendance.model");
const Student = require("../models/details/student-details.model");
const Subject = require("../models/subject.model");

// Get attendance for a student within a date range
const getStudentAttendanceController = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate } = req.query;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: "Student ID is required",
      });
    }

    const query = { studentId };

    // If date range provided, filter by it
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(query)
      .populate("subjectId", "name code")
      .populate("studentId", "firstName lastName enrollmentNo")
      .populate("createdBy", "firstName lastName")
      .sort({ date: -1 });

    if (!attendance || attendance.length === 0) {
      return res.status(200).json({
        success: true,
        data: [],
        message: "No attendance records found",
      });
    }

    res.json({
      success: true,
      message: "Attendance retrieved successfully",
      data: attendance,
    });
  } catch (error) {
    console.error("Error fetching student attendance:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get attendance for a subject/class on a specific date
const getSubjectAttendanceController = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const { date } = req.query;

    if (!subjectId) {
      return res.status(400).json({
        success: false,
        message: "Subject ID is required",
      });
    }

    const query = { subjectId };
    if (date) {
      query.date = new Date(date);
    }

    const attendance = await Attendance.find(query)
      .populate("studentId", "firstName lastName enrollmentNo")
      .populate("subjectId", "name code")
      .sort({ date: -1, "studentId.enrollmentNo": 1 });

    res.json({
      success: true,
      message: "Attendance retrieved successfully",
      data: attendance,
    });
  } catch (error) {
    console.error("Error fetching subject attendance:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Mark attendance (single or bulk)
const markAttendanceController = async (req, res) => {
  try {
    const { attendanceRecords } = req.body;

    if (!Array.isArray(attendanceRecords) || attendanceRecords.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid input. Provide an array of attendance records.",
      });
    }

    const createdBy = req.user?.id; // Assuming auth middleware sets req.user

    // Validate and prepare records
    const recordsToInsert = [];
    for (const record of attendanceRecords) {
      const { studentId, subjectId, date, status, remarks } = record;

      if (!studentId || !subjectId || !date || !status) {
        return res.status(400).json({
          success: false,
          message: "Each record must have studentId, subjectId, date, and status",
        });
      }

      // Check if record already exists for this student, subject, and date
      const existing = await Attendance.findOne({
        studentId,
        subjectId,
        date: new Date(date),
      });

      if (existing) {
        // Update existing record
        existing.status = status;
        existing.remarks = remarks || existing.remarks;
        existing.createdBy = createdBy;
        await existing.save();
      } else {
        recordsToInsert.push({
          studentId,
          subjectId,
          date: new Date(date),
          status,
          remarks: remarks || "",
          createdBy,
        });
      }
    }

    if (recordsToInsert.length > 0) {
      await Attendance.insertMany(recordsToInsert);
    }

    res.json({
      success: true,
      message: "Attendance marked successfully",
    });
  } catch (error) {
    console.error("Error marking attendance:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Delete attendance record
const deleteAttendanceController = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Attendance.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found",
      });
    }

    res.json({
      success: true,
      message: "Attendance record deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting attendance:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get attendance summary/stats for a student
const getAttendanceSummaryController = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { subjectId, startDate, endDate } = req.query;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: "Student ID is required",
      });
    }

    const query = { studentId };
    if (subjectId) query.subjectId = subjectId;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const records = await Attendance.find(query);

    const summary = {
      total: records.length,
      present: records.filter((r) => r.status === "present").length,
      absent: records.filter((r) => r.status === "absent").length,
      late: records.filter((r) => r.status === "late").length,
    };

    summary.percentage = summary.total > 0 
      ? ((summary.present + summary.late * 0.5) / summary.total * 100).toFixed(2)
      : 0;

    res.json({
      success: true,
      message: "Attendance summary retrieved successfully",
      data: summary,
    });
  } catch (error) {
    console.error("Error fetching attendance summary:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getStudentAttendanceController,
  getSubjectAttendanceController,
  markAttendanceController,
  deleteAttendanceController,
  getAttendanceSummaryController,
};
