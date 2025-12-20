// routes/auth.js
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Register
// router.post('/register', async (req, res) => {
//   const { username, email, password } = req.body; // ✅ destructure username too

//   // Validate all fields
//   if (!username || !email || !password) {
//     return res.status(400).json({ message: 'Username, email, and password are required.' });
//   }

//   try {
//     // Check for existing user
//     const existingUser = await User.findOne({ 
//       $or: [{ email }, { username }] 
//     });
//     if (existingUser) {
//       return res.status(400).json({ message: 'Username or email already exists.' });
//     }

//     // Create user with ALL required fields
//     const user = new User({ username, email, password }); // ✅ includes username
//     await user.save();
//     res.status(201).json({ message: 'Account created! Please log in.' });
//   } catch (err) {
//     console.error('Registration error:', err); // 🔍 Log full error

//     // Handle validation errors (e.g., username too short)
//     if (err.name === 'ValidationError') {
//       const messages = Object.values(err.errors).map(e => e.message);
//       return res.status(400).json({ message: messages.join('. ') });
//     }

//     // Handle duplicate key errors (if unique index violated)
//     if (err.code === 11000) {
//       return res.status(400).json({ message: 'Username or email already exists.' });
//     }

//     res.status(500).json({ message: 'Server error during registration.' });
//   }
// });

router.post('/register', async (req, res) => {
  const { username, email, password, dob } = req.body;

  if (!username || !email || !password || !dob) {
    return res.status(400).json({
      message: 'Username, email, password and date of birth are required.'
    });
  }

  try {
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: 'Username or email already exists.'
      });
    }

    const user = new User({
      username,
      email,
      password,
      dob   // ✅ DOB saved
    });

    await user.save();
    res.status(201).json({ message: 'Account created! Please log in.' });

  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});


// ... rest of login route unchanged
// routes/auth.js — login route ke andar
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        role: user.role  // ✅ yeh line add karein
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed.' });
  }
});
module.exports = router;