// Script to create initial HR and Employee users in MongoDB
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const { hashPassword } = require('../utils/password');

async function createUsers() {
  if (!process.env.HR_EMAIL || !process.env.HR_PASSWORD) {
    console.error('Error: HR_EMAIL and HR_PASSWORD environment variables must be set');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ems1');

  // HR user
  const hrEmail = process.env.HR_EMAIL;
  let user = await User.findOne({ email: hrEmail });
  if (!user) {
    const password = await hashPassword(process.env.HR_PASSWORD);
    user = new User({
      name: 'HR',
      email: hrEmail,
      password,
      role: 'HR',
      status: 'Active',
      mustChangePassword: true
    });
  await user.save();
  console.log('HR user created successfully');
  } else {
    console.log('HR user already exists.');
  }

  // Employee user
  if (!process.env.EMP_EMAIL || !process.env.EMP_PASSWORD) {
    console.error('Error: EMP_EMAIL and EMP_PASSWORD environment variables must be set');
    process.exit(1);
  }

  const empEmail = process.env.EMP_EMAIL;
  user = await User.findOne({ email: empEmail });
  if (!user) {
    const password = await hashPassword(process.env.EMP_PASSWORD);
    user = new User({
      name: 'Employee',
      email: empEmail,
      password,
      role: 'Employee',
      status: 'Active',
      mustChangePassword: true
    });
  await user.save();
  console.log('Employee user created successfully');
  } else {
    console.log('Employee user already exists.');
  }

  process.exit(0);
}

createUsers();
