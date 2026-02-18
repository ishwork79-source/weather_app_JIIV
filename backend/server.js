require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// ============== MIDDLEWARE ==============
app.use(cors({
  origin: "http://localhost:3000", // Your frontend URL
  credentials: true
}));
app.use(express.json());

// ============== CONNECT TO MONGODB ==============
connectDB();
// Add this IMMEDIATELY after connectDB():
connectDB();

// TEST MONGODB CONNECTION IMMEDIATELY
setTimeout(async () => {
  try {
    const mongoose = require('mongoose');
    const state = mongoose.connection.readyState;
    const states = {
      0: '❌ DISCONNECTED',
      1: '✅ CONNECTED',
      2: '⏳ CONNECTING',
      3: '⚠️ DISCONNECTING'
    };
    
    console.log("\n" + "=".repeat(50));
    console.log("🔍 MONGODB CONNECTION CHECK:");
    console.log("=".repeat(50));
    console.log(`Status: ${states[state]}`);
    
    if (state === 1) {
      console.log(`Database: ${mongoose.connection.name}`);
      console.log(`Host: ${mongoose.connection.host}`);
      
      // Try to count users
      try {
        const User = require('./models/user');
        const count = await User.countDocuments();
        console.log(`Users in database: ${count}`);
      } catch (err) {
        console.log(`Cannot access users: ${err.message}`);
      }
    }
    console.log("=".repeat(50) + "\n");
  } catch (error) {
    console.log("❌ Connection check failed:", error.message);
  }
}, 2000);

// ============== IMPORT ROUTES ==============
const weatherRoutes = require("./routes/weatherRoutes");
const authRoutes = require("./routes/authRoutes");

// ============== USE ROUTES ==============
app.use("/api/weather", weatherRoutes);
app.use("/api/auth", authRoutes);

// ============== TEST ROUTE ==============
app.get("/", (req, res) => {
  res.json({ 
    success: true,
    message: "🌤️ Weather Quest API is running!",
    endpoints: {
      weather: "GET /api/weather?city=London",
      signup: "POST /api/auth/signup",
      login: "POST /api/auth/login"
    }
  });
});

// ============== CHECK DATABASE ROUTE ==============
app.get("/api/check-db", async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const state = mongoose.connection.readyState;
    const states = {
      0: '❌ Disconnected',
      1: '✅ Connected',
      2: '⏳ Connecting',
      3: '⚠️ Disconnecting'
    };
    
    // Count users in database
    const User = require("./models/user");
    const userCount = await User.countDocuments();
    
    res.json({
      success: true,
      database: {
        status: states[state],
        name: mongoose.connection.name || 'Not connected',
        host: mongoose.connection.host || 'None',
        users: userCount
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// ============== 404 HANDLER ==============
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: "Route not found" 
  });
});

// ============== ERROR HANDLER ==============
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ 
    success: false,
    message: "Something went wrong!" 
  });
});

// ============== START SERVER ==============
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("\n" + "=".repeat(50));
  console.log("🚀 SERVER STARTED SUCCESSFULLY!");
  console.log("=".repeat(50));
  console.log(`📡 PORT: ${PORT}`);
  console.log(`🌤️  Weather API: http://localhost:${PORT}/api/weather?city=London`);
  console.log(`🔑 Auth API: http://localhost:${PORT}/api/auth`);
  console.log(`🗄️  MongoDB: ${process.env.MONGO_URI.split('@')[1].split('/')[0]}`);
  console.log(`📁 Database: weather_app`);
  console.log(`📂 Collection: users`);
  console.log("=".repeat(50) + "\n");
});