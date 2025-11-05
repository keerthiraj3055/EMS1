// Script to create an initial admin user in MongoDB
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const { hashPassword } = require('../utils/password');

function generatePassword(len = 12) {
  return Math.random().toString(36).slice(-len);
}

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ems1');
  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin user already exists.');
    process.exit(0);
  }
  const plain = process.env.ADMIN_PASSWORD || generatePassword(12);
  const password = await hashPassword(plain);
  const admin = new User({
    name: 'Admin',
    email,
    password,
    role: 'Admin',
    status: 'Active',
    mustChangePassword: true
  });
  await admin.save();
  console.log('\n✅ Admin account created successfully!');
  console.log(`📧 Email: ${email}`);
  
  if (process.env.ADMIN_PASSWORD) {
    console.log('🔐 Using password from ADMIN_PASSWORD environment variable');
    console.log('⚠️  Please change this password after first login\n');
  } else {
    console.log('\n⚠️  IMPORTANT: No password was provided in environment variables.');
    console.log('🔑 You must set a password using one of these methods:');
    console.log('1. Set ADMIN_PASSWORD environment variable and run this script again');
    console.log('2. Use the resetAdminPassword.js script');
    console.log('3. Reset password through the database\n');
  }
  
  console.log('📝 Next steps:');
  console.log('1. Start the backend server: npm start');
  console.log('2. Start the frontend: cd ../frontend && npm start');
  console.log('3. Login and change the password if needed\n');
  
  process.exit(0);
}

createAdmin();
