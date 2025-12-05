// backend/src/config/config.js
require('dotenv').config();

module.exports = {
  COLLEGE_LOCATION: {
    lat: Number(process.env.COLLEGE_LAT) || 8.725447,
    lng: Number(process.env.COLLEGE_LNG) || 77.680992
  },

  RADIUS_METERS: Number(process.env.RADIUS_METERS) || 200,

  BCRYPT_ROUNDS: Number(process.env.BCRYPT_ROUNDS) || 12,

  JWT_SECRET: process.env.JWT_SECRET || 'fallback-secret-key',
  JWT_EXPIRY: process.env.JWT_EXPIRY || '24h'
};
