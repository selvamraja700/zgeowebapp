// backend/src/controllers/adminController.js
const Timetable = require('../models/Timetable');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

// GET /api/admin/timetable?department=&semester=&section=&dayOfWeek=
exports.getTimetable = async (req, res, next) => {
  try {
    const { department, semester, section, dayOfWeek } = req.query;

    if (!department || !semester || !section || !dayOfWeek) {
      return res.status(400).json({ message: 'department, semester, section, dayOfWeek required' });
    }

    const doc = await Timetable.findOne({
      department: department.toUpperCase(),
      semester: Number(semester),
      section: section.toUpperCase(),
      dayOfWeek
    }).lean();

    if (!doc) {
      return res.json({ periods: [] });
    }

    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/timetable  (create or replace for that key)
exports.upsertTimetable = async (req, res, next) => {
  try {
    const { department, semester, section, dayOfWeek, periods } = req.body;

    if (!department || !semester || !section || !dayOfWeek || !Array.isArray(periods)) {
      return res.status(400).json({ message: 'Invalid timetable payload' });
    }

    const payload = {
      department: department.toUpperCase(),
      semester: Number(semester),
      section: section.toUpperCase(),
      dayOfWeek,
      periods,
      isActive: true,
      createdBy: req.user.id
    };

    const doc = await Timetable.findOneAndUpdate(
      {
        department: payload.department,
        semester: payload.semester,
        section: payload.section,
        dayOfWeek: payload.dayOfWeek
      },
      payload,
      { upsert: true, new: true }
    );

    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/timetable/:id
exports.updateTimetable = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const doc = await Timetable.findByIdAndUpdate(id, updates, { new: true });
    if (!doc) {
      return res.status(404).json({ message: 'Timetable not found' });
    }

    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/timetable/:id
exports.deleteTimetable = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Timetable.findByIdAndDelete(id);
    res.json({ message: 'Timetable deleted (if it existed)' });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/attendance?department=&semester=&section=
exports.listAttendance = async (req, res, next) => {
  try {
    const { department, semester, section } = req.query;

    if (!department || !semester || !section) {
      return res.status(400).json({ message: 'department, semester, section required' });
    }

    const docs = await Attendance.find({
      department: department.toUpperCase(),
      semester: Number(semester),
      section: section.toUpperCase()
    })
      .populate('userId', 'fullName username')
      .sort({ date: -1 })
      .limit(100)
      .lean();

    const mapped = docs.map((d) => {
      const presentCount = d.periods.filter((p) => p.status === 'present').length;
      const totalPeriods = d.periods.length;

      return {
        _id: d._id,
        date: d.date,
        presentCount,
        totalPeriods,
        user: {
          fullName: d.userId?.fullName,
          username: d.userId?.username
        }
      };
    });

    res.json(mapped);
  } catch (err) {
    next(err);
  }
};
