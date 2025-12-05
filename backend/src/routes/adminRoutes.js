// backend/src/routes/adminRoutes.js
const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const {
  upsertTimetable,
  getTimetable,
  updateTimetable,
  deleteTimetable,
  listAttendance
} = require('../controllers/adminController');

// All admin routes: auth + admin role
router.use(auth, admin);

// Timetable CRUD
router.get('/timetable', getTimetable);           // ?department&semester&section&dayOfWeek
router.post('/timetable', upsertTimetable);       // create or replace for that day
router.patch('/timetable/:id', updateTimetable);  // partial update by id
router.delete('/timetable/:id', deleteTimetable); // optional delete

// Attendance listing by dept/sem/section
router.get('/attendance', listAttendance);        // used by AttendanceViewer

module.exports = router;
