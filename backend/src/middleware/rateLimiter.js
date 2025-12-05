// backend/src/middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');

// Generic builder if you want to reuse in multiple places
const buildLimiter = ({ windowMs = 15 * 60 * 1000, max = 50 } = {}) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many requests from this IP, please try again later.'
  });

// Specific limiters
const authLimiter = buildLimiter({ windowMs: 15 * 60 * 1000, max: 20 });
const generalLimiter = buildLimiter({ windowMs: 60 * 1000, max: 100 });

module.exports = { buildLimiter, authLimiter, generalLimiter };
