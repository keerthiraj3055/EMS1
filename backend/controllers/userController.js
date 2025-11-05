const User = require('../models/User');
const { hashPassword } = require('../utils/password');
// Email notification logic removed as per requirements.

// HR creates employee
exports.addEmployee = async (req, res) => {
  const { name, email, department, designation, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Email already exists' });
  const tempPassword = password || Math.random().toString(36).slice(-8);
  const hashed = await hashPassword(tempPassword);
  const user = new User({ name, email, department, designation, password: hashed, role: 'Employee', status: 'Active', mustChangePassword: true });
  await user.save();
  // Return credentials in response for frontend dialog
  res.json({ message: 'Employee added', user: { id: user._id, name, email, department, designation }, credentials: { email, password: tempPassword } });
};


// HR/ADMIN: list all employees
exports.listEmployees = async (req, res) => {
  const users = await User.find({ role: 'Employee' });
  res.json(users);
};

// HR/ADMIN: delete employee permanently
exports.deleteEmployee = async (req, res) => {
  const { id } = req.params;
  console.log(`[DELETE] Attempting to delete user with id: ${id}`);
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    console.log(`[DELETE] Employee not found for id: ${id}`);
    return res.status(404).json({ message: 'Employee not found' });
  }
  console.log(`[DELETE] Employee deleted: ${user.email}`);
  res.json({ message: 'Employee deleted' });
};
