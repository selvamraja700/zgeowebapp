// backend/src/models/Timetable.js
const mongoose = require('mongoose');

const periodSchema = new mongoose.Schema(
  {
    periodNumber: { type: Number, required: true },
    startTime: { type: String, required: true }, // "09:00"
    endTime: { type: String, required: true },   // "09:50"
    subjectCode: { type: String, required: true },
    subjectName: { type: String, required: true },
    roomNo: { type: String }
  },
  { _id: false }
);

const timetableSchema = new mongoose.Schema(
  {
    department: { type: String, required: true, uppercase: true },
    semester: { type: Number, required: true },
    section: { type: String, required: true, uppercase: true },
    dayOfWeek: { type: String, required: true }, // Monday, Tuesday...
    periods: { type: [periodSchema], default: [] },
    isActive: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

timetableSchema.index(
  { department: 1, semester: 1, section: 1, dayOfWeek: 1 },
  { unique: true }
);

module.exports = mongoose.model('Timetable', timetableSchema);
