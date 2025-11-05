const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get own profile
router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Update own profile
router.put('/me', auth, async (req, res) => {
  const { name, department, designation } = req.body;
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (name) user.name = name;
  if (department) user.department = department;
  if (designation) user.designation = designation;
  await user.save();
  res.json({ message: 'Profile updated', user });
});

module.exports = router;
