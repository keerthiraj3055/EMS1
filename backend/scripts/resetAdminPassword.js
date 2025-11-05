// Script to reset a user's password (e.g., admin) safely from environment or args
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const { hashPassword } = require('../utils/password');

async function resetPassword() {
  try {
    // For security this script accepts values ONLY from environment variables.
    // Do NOT pass passwords on the command line (they may be visible in process lists or shell history).
    const email = process.env.ADMIN_EMAIL;
    const newPassword = process.env.ADMIN_PASSWORD;

    if (!email || !newPassword) {
      console.error('Error: ADMIN_EMAIL and ADMIN_PASSWORD environment variables must be set');
      console.error('Please set these variables securely before running this script.');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ems1');

    const user = await User.findOne({ email });
    if (!user) {
      console.error('Error: User not found. Please check the provided email address.');
      process.exit(1);
    }

    user.password = await hashPassword(newPassword);
    // allow immediate login with new password; adjust if you want to force change
    user.mustChangePassword = false;
    await user.save();

    console.log('Password updated successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error resetting password:', err.message || err);
    process.exit(1);
  }
}

resetPassword();
