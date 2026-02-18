const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ============== SIGNUP ==============
exports.signup = async (req, res) => {
  const { email, password, confirmPassword } = req.body;

  console.log("📝 Signup attempt:", { email });

  try {
    // 1. Check if all fields are provided
    if (!email || !password || !confirmPassword) {
      return res.status(400).json({ 
        success: false,
        message: "All fields are required" 
      });
    }

    // 2. Check if passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({ 
        success: false,
        message: "Passwords do not match" 
      });
    }

    // 3. Check password length
    if (password.length < 6) {
      return res.status(400).json({ 
        success: false,
        message: "Password must be at least 6 characters" 
      });
    }

    // 4. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: "User already exists" 
      });
    }

    // 5. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // 6. Create user in MongoDB
    const user = await User.create({ 
      email, 
      password: hashedPassword 
    });

    console.log("✅ User created in MongoDB:", user.email, "ID:", user._id);

    // 7. Create token (auto-login after signup)
    const token = jwt.sign(
      { 
        id: user._id, 
        email: user.email 
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 8. Send success response with token
    res.status(201).json({
      success: true,
      message: "Signup successful!",
      token,
      user: {
        id: user._id,
        email: user.email
      }
    });

  } catch (error) {
    console.error("❌ Signup error:", error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false,
        message: "Email already exists" 
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: "Signup failed. Please try again." 
    });
  }
};

// ============== LOGIN ==============
exports.login = async (req, res) => {
  const { email, password } = req.body;

  console.log("🔑 Login attempt:", { email });

  try {
    // 1. Check if all fields are provided
    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: "Email and password are required" 
      });
    }

    // 2. Check if user exists in MongoDB
    const user = await User.findOne({ email });
    if (!user) {
      console.log("❌ User not found in MongoDB:", email);
      return res.status(400).json({ 
        success: false,
        message: "Invalid email or password" 
      });
    }

    // 3. Check if password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ Invalid password for:", email);
      return res.status(400).json({ 
        success: false,
        message: "Invalid email or password" 
      });
    }

    // 4. Create token
    const token = jwt.sign(
      { 
        id: user._id, 
        email: user.email 
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    console.log("✅ Login successful:", user.email);

    // 5. Send success response
    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        email: user.email
      }
    });

  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ 
      success: false,
      message: "Login failed. Please try again." 
    });
  }
};