const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const {
  register,
  login,
  logout,
  getMe,
  checkUsername
} = require('../controllers/authController');

router.get('/username-check/:username', checkUsername);
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

// FIXED: Add middleware
router.get('/me', auth, getMe);

module.exports = router;
