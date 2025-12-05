// backend/src/controllers/studentController.js
const Timetable = require('../models/Timetable');
const Attendance = require('../models/Attendance');
const Holiday = require('../models/Holiday');
const DayOverride = require('../models/DayOverride');
const { COLLEGE_LOCATION, RADIUS_METERS } = require('../config/config');
const { distanceInMeters } = require('../utils/geoUtils');

// Helper: get effective day (override or system)
async function getEffectiveDay({ user, date }) {
  const today = new Date(date);
  today.setHours(0, 0, 0, 0);

  const override = await DayOverride.findOne({
    date: today,
    department: user.department,
    semester: user.semester,
    section: user.section
  }).lean();

  if (override) return override.overrideDay;

  const weekday = today.toLocaleDateString('en-US', { weekday: 'long' });
  return weekday;
}

// Helper: find current period in timetable
function findCurrentPeriod(periods, nowStr) {
  // nowStr "HH:MM"
  return periods.find((p) => p.startTime <= nowStr && nowStr <= p.endTime);
}

exports.markAttendance = async (req, res, next) => {
  try {
    const { lat, lng } = req.body;
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const now = new Date();
    const dateOnly = new Date(now);
    dateOnly.setHours(0, 0, 0, 0);

    const timeStr = now.toTimeString().slice(0, 5); // "HH:MM"

    const effectiveDay = await getEffectiveDay({ user, date: now });

    // Load timetable for this user + day
    const timetable = await Timetable.findOne({
      department: user.department,
      semester: user.semester,
      section: user.section,
      dayOfWeek: effectiveDay,
      isActive: true
    }).lean();

    if (!timetable) {
      return res.json({ message: 'No timetable for today' });
    }

    const currentPeriod = findCurrentPeriod(timetable.periods, timeStr);
    if (!currentPeriod) {
      return res.json({ message: 'No active period right now' });
    }

    // If no coords, mark absent silently (or just skip)
    let status = 'absent';
    if (typeof lat === 'number' && typeof lng === 'number') {
      const dist = distanceInMeters(lat, lng, COLLEGE_LOCATION.lat, COLLEGE_LOCATION.lng);
      if (dist <= RADIUS_METERS) {
        status = 'present';
      }
    }

    // Upsert attendance doc for this user & day
    let attendance = await Attendance.findOne({
      userId: user.id,
      date: dateOnly
    });

    if (!attendance) {
      attendance = new Attendance({
        userId: user.id,
        date: dateOnly,
        department: user.department,
        semester: user.semester,
        section: user.section,
        effectiveDay,
        periods: []
      });
    }

    // Update or push this period
    const idx = attendance.periods.findIndex(
      (p) => p.periodNumber === currentPeriod.periodNumber
    );

    const periodPayload = {
      periodNumber: currentPeriod.periodNumber,
      subjectCode: currentPeriod.subjectCode,
      subjectName: currentPeriod.subjectName,
      startTime: currentPeriod.startTime,
      endTime: currentPeriod.endTime,
      status
    };

    if (idx >= 0) {
      attendance.periods[idx] = periodPayload;
    } else {
      attendance.periods.push(periodPayload);
    }

    await attendance.save();

    res.json({
      message: `Marked ${status} for period ${currentPeriod.periodNumber}`,
      status
    });
  } catch (err) {
    next(err);
  }
};

exports.getInfoMessage = async (req, res, next) => {
  try {
    const user = req.user;
    const now = new Date();
    const dateOnly = new Date(now);
    dateOnly.setHours(0, 0, 0, 0);

    // Holiday?
    const holiday = await Holiday.findOne({ date: dateOnly }).lean();
    if (holiday) {
      return res.json({
        message: `Today is ${holiday.name}. Enjoy your day!`
      });
    }

    const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });
    if (weekday === 'Sunday') {
      return res.json({ message: 'Enjoy your Sunday! No classes today.' });
    }

    const hour = now.getHours();
    const minutes = now.getMinutes();
    const timeVal = hour * 60 + minutes;

    let message = 'Welcome to your dashboard!';

    // Basic time-based messages
    if (timeVal < 9 * 60) {
      message = 'Classes will start soon. Get ready for the day.';
    } else if (timeVal >= 9 * 60 && timeVal < 17 * 60) {
      message = 'College hours in progress. Make sure you attend your classes.';
    } else if (timeVal >= 17 * 60) {
      message = 'College is over. Plan for tomorrow.';
    }

    // Lunch example 13:00–14:00
    if (timeVal >= 13 * 60 && timeVal < 14 * 60) {
      message = 'Enjoy your lunch break (1–2 PM).';
    }

    res.json({ message });
  } catch (err) {
    next(err);
  }
};

exports.getAttendanceSummary = async (req, res, next) => {
  try {
    const user = req.user;
    const today = new Date();
    const dateOnly = new Date(today);
    dateOnly.setHours(0, 0, 0, 0);

    const startOfWeek = new Date(dateOnly);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + 1); // Monday

    const startOfMonth = new Date(dateOnly.getFullYear(), dateOnly.getMonth(), 1);

    const [todayDocs, weekDocs, monthDocs] = await Promise.all([
      Attendance.find({ userId: user.id, date: dateOnly }).lean(),
      Attendance.find({ userId: user.id, date: { $gte: startOfWeek, $lte: dateOnly } }).lean(),
      Attendance.find({ userId: user.id, date: { $gte: startOfMonth, $lte: dateOnly } }).lean()
    ]);

    const calc = (docs) => {
      let total = 0;
      let present = 0;
      docs.forEach((d) => {
        d.periods.forEach((p) => {
          total += 1;
          if (p.status === 'present') present += 1;
        });
      });
      const absent = total - present;
      const percentage = total === 0 ? 0 : (present / total) * 100;
      return { total, present, absent, percentage };
    };

    res.json({
      today: calc(todayDocs),
      week: calc(weekDocs),
      month: calc(monthDocs)
    });
  } catch (err) {
    next(err);
  }
};

exports.setDayOverride = async (req, res, next) => {
  try {
    const user = req.user;
    const { overrideDay } = req.body;

    const today = new Date();
    const dateOnly = new Date(today);
    dateOnly.setHours(0, 0, 0, 0);

    if (!overrideDay) {
      // remove override for today
      await DayOverride.deleteOne({
        date: dateOnly,
        department: user.department,
        semester: user.semester,
        section: user.section
      });
      return res.json({ message: 'Override cleared' });
    }

    const validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    if (!validDays.includes(overrideDay)) {
      return res.status(400).json({ message: 'Invalid override day' });
    }

    await DayOverride.findOneAndUpdate(
      {
        date: dateOnly,
        department: user.department,
        semester: user.semester,
        section: user.section
      },
      {
        overrideDay,
        createdBy: user.id
      },
      { upsert: true, new: true }
    );

    res.json({ message: `Override set to ${overrideDay}` });
  } catch (err) {
    next(err);
  }
};
