const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["child", "parent"], required: true },
  age: { type: Number },
  lastLogin: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
