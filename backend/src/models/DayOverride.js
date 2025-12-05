// backend/src/models/DayOverride.js
const mongoose = require('mongoose');

const dayOverrideSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    department: { type: String, required: true },
    semester: { type: Number, required: true },
    section: { type: String, required: true },
    overrideDay: { type: String, required: true }, // e.g. "Friday"
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

dayOverrideSchema.index(
  { date: 1, department: 1, semester: 1, section: 1 },
  { unique: true }
);

module.exports = mongoose.model('DayOverride', dayOverrideSchema);
