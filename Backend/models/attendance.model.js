const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "StudentDetails",
    required: true,
  },
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ["present", "absent", "late"],
    required: true,
  },
  remarks: {
    type: String,
    default: "",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FacultyDetails",
  },
}, {
  timestamps: true,
});

// Index for faster queries
attendanceSchema.index({ studentId: 1, date: -1 });
attendanceSchema.index({ subjectId: 1, date: -1 });

module.exports = mongoose.model("Attendance", attendanceSchema);
