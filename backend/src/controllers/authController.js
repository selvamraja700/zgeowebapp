// backend/src/controllers/authController.js
const User = require('../models/User');
const { usernameBloom } = require('../utils/bloomFilter');
const { signToken } = require('../utils/jwtUtils');

// Send JWT cookie
const sendToken = (res, user) => {
  const token = signToken({
    id: user._id,
    role: user.role,
    department: user.department,
    semester: user.semester,
    section: user.section
  });

  res.cookie('accessToken', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: 24 * 60 * 60 * 1000
  });

  return token;
};


// ---------------------------------------------------------------------
// Username Availability Check
// ---------------------------------------------------------------------
exports.checkUsername = async (req, res, next) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({ message: 'Username required' });
    }

    // Fast Bloom filter
    if (!usernameBloom.mightContain(username)) {
      return res.json({ available: true });
    }

    const existing = await User.findOne({ username }).lean();
    if (!existing) {
      return res.json({ available: true });
    }

    const suggestions = [
      `${username}123`,
      `${username}_01`,
      `${username}${Math.floor(Math.random() * 1000)}`
    ];

    res.json({
      available: false,
      message: 'Username already taken',
      suggestions
    });
  } catch (err) {
    next(err);
  }
};


// ---------------------------------------------------------------------
// REGISTER
// ---------------------------------------------------------------------
exports.register = async (req, res, next) => {
  try {
    const { username, email, fullName, password, department } = req.body;

    if (!username || !email || !fullName || !password || !department) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check duplicates
    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) {
      return res.status(400).json({ message: 'Username or email already exists' });
    }

    // User creation
    const user = await User.create({
      username,
      email,
      fullName,
      passwordHash: password, // hashed automatically in pre-save
      department
      // semester/section have model defaults
    });

    usernameBloom.add(username);

    sendToken(res, user);

    res.status(201).json({
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        department: user.department,
        semester: user.semester,
        section: user.section
      }
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    next(err);
  }
};


// ---------------------------------------------------------------------
// LOGIN
// ---------------------------------------------------------------------
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    const ok = await user.comparePassword(password);
    if (!ok) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    sendToken(res, user);

    res.json({
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        department: user.department,
        semester: user.semester,
        section: user.section
      }
    });
  } catch (err) {
    next(err);
  }
};


// ---------------------------------------------------------------------
// LOGOUT
// ---------------------------------------------------------------------
exports.logout = async (req, res, next) => {
  try {
    res.clearCookie('accessToken');
    res.json({ message: 'Logged out' });
  } catch (err) {
    next(err);
  }
};


// ---------------------------------------------------------------------
// GET ME (Authenticated User)
// ---------------------------------------------------------------------
exports.getMe = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const user = await User.findById(req.user.id).lean();
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    res.json({
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        department: user.department,
        semester: user.semester,
        section: user.section
      }
    });
  } catch (err) {
    next(err);
  }
};
