const express = require("express");
const axios = require("axios");
const router = express.Router();

const Chat = require("../models/ChatMessage");
const auth = require("../middleware/authMiddleware");

/**
 * TEMP emotion & sentiment detectors
 * (Replace later with ML APIs — structure stays SAME)
 */
function detectEmotion(text) {
  text = text.toLowerCase();
  if (text.includes("sad") || text.includes("cry")) return "sad";
  if (text.includes("angry") || text.includes("mad")) return "angry";
  if (text.includes("happy") || text.includes("good")) return "happy";
  return "neutral";
}

function detectSentiment(text) {
  text = text.toLowerCase();
  if (text.includes("bad") || text.includes("sad") || text.includes("angry"))
    return "negative";
  return "positive";
}

/**
 * CHAT ENDPOINT
 */
router.post("/", auth(["child", "parent"]), async (req, res) => {
  try {
    const { text } = req.body;
    const userId = req.user.id;
    const role = req.user.role;

    // 1️⃣ Emotion + Sentiment
    const emotion = detectEmotion(text);
    const sentiment = detectSentiment(text);

    // 2️⃣ Get stored autism severity (TEMP — replace with DB later)
    // Example: fetched from screening result
    const severity = req.user.autismSeverity || "MODERATE";

    // 3️⃣ Call ML RESPONSE API
    const mlResponse = await axios.post("http://127.0.0.1:8000/respond", {
      severity,
      emotion,
      sentiment,
    });

    const botReply = mlResponse.data;

    // 4️⃣ Save chat
    await Chat.create({
      userId,
      role,
      message: text,
      response: botReply.message,
      tone: botReply.tone,
      action: botReply.action,
    });

    // 5️⃣ Send response to frontend
    res.json({
      reply: botReply.message,
      tone: botReply.tone,
      action: botReply.action,
    });
  } catch (error) {
    console.error("Chat error:", error.message);
    res.status(500).json({
      reply: "I’m here with you. Let’s take a moment.",
      tone: "calm",
      action: "none",
    });
  }
});

module.exports = router;
