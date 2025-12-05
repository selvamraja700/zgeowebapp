// backend/src/models/Holiday.js
const mongoose = require('mongoose');

const holidaySchema = new mongoose.Schema(
  {
    date: { type: Date, unique: true, required: true },
    name: { type: String, required: true },
    description: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Holiday', holidaySchema);
