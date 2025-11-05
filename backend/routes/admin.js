const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { hashPassword } = require('../utils/password');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Admin creates HR account
router.post('/create-hr', auth, role('Admin'), async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Email already exists' });
  const tempPassword = password || Math.random().toString(36).slice(-8);
  const hashed = await hashPassword(tempPassword);
  const user = new User({ name, email, password: hashed, role: 'HR', status: 'Active', mustChangePassword: true });
  await user.save();
  res.json({
    message: 'HR account created',
    user: { id: user._id, name, email },
    credentials: { email, password: tempPassword }
  });
});

// Admin: list all HRs
router.get('/hrs', auth, role('Admin'), async (req, res) => {
  const hrs = await User.find({ role: 'HR' });
  res.json(hrs);
});

// Admin: system stats
router.get('/stats', auth, role('Admin'), async (req, res) => {
  const totalEmployees = await User.countDocuments({ role: 'Employee' });
  const totalHRs = await User.countDocuments({ role: 'HR' });

  // Attendance and leave stats for today
  const Attendance = require('../models/Attendance');
  const Leave = require('../models/Leave');
  const today = new Date();
  today.setHours(0,0,0,0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  // Present today
  const presentToday = await Attendance.countDocuments({ date: { $gte: today, $lt: tomorrow }, status: 'Present' });
  // On leave today (approved leaves overlapping today)
  const leavesToday = await Leave.countDocuments({
    status: 'Approved',
    from: { $lte: today },
    to: { $gte: today }
  });

  res.json({ totalEmployees, totalHRs, presentToday, leavesToday });
});

module.exports = router;
