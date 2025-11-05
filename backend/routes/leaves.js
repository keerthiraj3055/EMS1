const express = require('express');
const router = express.Router();
const Leave = require('../models/Leave');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Employee applies for leave
router.post('/apply', auth, role('Employee'), async (req, res) => {
  const { from, to, reason } = req.body;
  const leave = new Leave({ user: req.user.id, from, to, reason });
  await leave.save();
  res.json({ message: 'Leave applied', leave });
});

// Employee views own leaves
router.get('/my', auth, role('Employee'), async (req, res) => {
  const leaves = await Leave.find({ user: req.user.id });
  res.json(leaves);
});

// HR views all leave requests
router.get('/all', auth, role('HR'), async (req, res) => {
  const leaves = await Leave.find().populate('user', 'name email');
  res.json(leaves);
});

// HR approves/rejects leave
router.post('/:id/decision', auth, role('HR'), async (req, res) => {
  const { status } = req.body; // 'Approved' or 'Rejected'
  const leave = await Leave.findById(req.params.id);
  if (!leave) return res.status(404).json({ message: 'Leave not found' });
  leave.status = status;
  await leave.save();
  res.json({ message: `Leave ${status.toLowerCase()}` });
});

module.exports = router;
