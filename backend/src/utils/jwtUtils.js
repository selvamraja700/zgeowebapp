// backend/src/utils/jwtUtils.js
const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRY } = require('../config/config');

if (!JWT_SECRET) {
  console.warn('⚠️ JWT_SECRET is not set in .env – JWT signing will fail');
}

const signToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRY });
};

const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = { signToken, verifyToken };
