// backend/src/routes/studentRoutes.js
const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const {
  markAttendance,
  getAttendanceSummary,
  getInfoMessage,
  setDayOverride
} = require('../controllers/studentController');

// All student routes require authentication
router.use(auth);

// Dashboard info: current period / messages
router.get('/info-message', getInfoMessage);

// Mark attendance using geo coordinates from frontend
router.post('/attendance/mark', markAttendance);

// Summary tabs: today / week / month
router.get('/attendance/summary', getAttendanceSummary);

// Timetable override: "use Friday order today"
router.post('/override-day', setDayOverride);

module.exports = router;
