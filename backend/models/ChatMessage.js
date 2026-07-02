const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: { type: String, enum: ["child", "parent"] },
    message: String,
    response: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("ChatMessage", chatSchema);
