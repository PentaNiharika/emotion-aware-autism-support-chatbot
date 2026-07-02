const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }
    
    const hash = await bcrypt.hash(password, 10);
    const { age } = req.body; // Extract age from request body
    
    // Validate age for child registration
    if (role === "child" && (!age || age <= 16)) {
      return res.status(400).json({ msg: "Child must be older than 16 years" });
    }
    
    const user = await User.create({ email, role, password: hash, age });
    res.json({ msg: "Registered successfully", user });
  } catch (err) {
    res.status(500).json({ msg: "Registration error", error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (role === "admin") {
      if (
        email === process.env.ADMIN_EMAIL &&
        password === process.env.ADMIN_PASSWORD
      ) {
        const token = jwt.sign({ role: "admin", email }, process.env.JWT_SECRET);
        return res.json({ token, role: "admin" });
      }
      return res.status(401).json({ msg: "Invalid admin credentials" });
    }

    const user = await User.findOne({ email, role });
    if (!user) return res.status(401).json({ msg: "User not found" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ msg: "Wrong password" });

    // update lastLogin timestamp
    try {
      user.lastLogin = Date.now();
      await user.save();
    } catch (e) {
      // non-fatal
      console.error("Failed to update lastLogin:", e.message);
    }

    const token = jwt.sign({ id: user._id, role, email }, process.env.JWT_SECRET);
    res.json({ token, role, user });
  } catch (err) {
    res.status(500).json({ msg: "Login error", error: err.message });
  }
});

// Get all users (admin only)
router.get("/users", auth(["admin"]), async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching users", error: err.message });
  }
});

module.exports = router;
