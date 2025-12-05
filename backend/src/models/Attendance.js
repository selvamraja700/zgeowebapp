// backend/src/models/Attendance.js
const mongoose = require('mongoose');

const periodAttendanceSchema = new mongoose.Schema(
  {
    periodNumber: { type: Number, required: true },
    subjectCode: { type: String, required: true },
    subjectName: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    status: { type: String, enum: ['present', 'absent'], required: true }
  },
  { _id: false }
);

const attendanceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    department: { type: String, required: true },
    semester: { type: Number, required: true },
    section: { type: String, required: true },
    effectiveDay: { type: String, required: true }, // Monday, Friday override, etc.
    periods: { type: [periodAttendanceSchema], default: [] }
  },
  { timestamps: true }
);

attendanceSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
