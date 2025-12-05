// backend/src/middleware/auth.js
const { verifyToken } = require('../utils/jwtUtils');

module.exports = (req, res, next) => {
  try {
    // Prefer HTTP-only cookie, fallback to Bearer token
    const header = req.headers.authorization || '';
    const bearerToken = header.startsWith('Bearer ') ? header.slice(7) : null;
    const cookieToken = req.cookies?.accessToken;

    const token = cookieToken || bearerToken;

    if (!token) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const decoded = verifyToken(token);

    req.user = {
      id: decoded.id,
      role: decoded.role,
      department: decoded.department,
      semester: decoded.semester,
      section: decoded.section
    };

    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
