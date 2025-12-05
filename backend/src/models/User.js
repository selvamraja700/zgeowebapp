// backend/src/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { BCRYPT_ROUNDS } = require('../config/config');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true, required: true, trim: true, index: true },
    email: { type: String, unique: true, required: true, lowercase: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    department: { type: String, required: true, uppercase: true }, // MCA, MSC, etc.
    semester: { type: Number, min: 1, max: 8, default: 1 },
    section: { type: String, uppercase: true, default: 'A' },
    role: { type: String, enum: ['student', 'admin'], default: 'student' }
  },
  { timestamps: true }
);

// Hash when passwordHash is set/changed
userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  const rounds = Number.isFinite(BCRYPT_ROUNDS) ? BCRYPT_ROUNDS : 12;
  this.passwordHash = await bcrypt.hash(this.passwordHash, rounds);
  next();
});

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);
