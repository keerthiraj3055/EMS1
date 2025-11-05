const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Employee marks attendance
router.post('/mark', auth, role('Employee'), async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const existing = await Attendance.findOne({ user: req.user.id, date: today });
  if (existing) return res.status(400).json({ message: 'Attendance already marked for today' });
  const attendance = new Attendance({ user: req.user.id, date: today, status: 'Present' });
  await attendance.save();
  res.json({ message: 'Attendance marked', attendance });
});

// Employee views own attendance
router.get('/my', auth, role('Employee'), async (req, res) => {
  const records = await Attendance.find({ user: req.user.id });
  res.json(records);
});

// HR views all attendance
router.get('/all', auth, role('HR'), async (req, res) => {
  const records = await Attendance.find().populate('user', 'name email');
  res.json(records);
});

module.exports = router;
