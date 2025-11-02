// createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Apna MongoDB connection string yahan daalein (wahi jo aapke .env ya server.js mein hai)
const MONGODB_URI = 'mongodb://127.0.0.1:27017/schoolapp'; // 👈 apna DB name check karein

const User = require('./models/User'); // User model ka path

async function createAdmin() {
  try {
    // MongoDB se connect karein
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Admin credentials
    const adminData = {
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123', // Plain text — hash automatically hoga
      role: 'admin'
    };

    // Check: kya admin pehle se hai?
    const existingAdmin = await User.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log('⚠️ Admin user already exists!');
      await mongoose.disconnect();
      return;
    }

    // Admin user banayein
    const adminUser = new User(adminData);
    await adminUser.save();

    console.log('🎉 Admin user created successfully!');
    console.log('📧 Email: admin@example.com');
    console.log('🔑 Password: admin123');
  } catch (error) {
    console.error('❌ Error creating admin:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run karein
createAdmin();