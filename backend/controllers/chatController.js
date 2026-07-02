const axios = require("axios");

exports.chatWithBot = async (req, res) => {
  try {
    const { message } = req.body;

    // 1️⃣ Example: severity already stored after screening
    // (for now hardcode OR fetch from DB)
    const severity = "MODERATE";

    // 2️⃣ Call Emotion ML API
    const emotionRes = await axios.post("http://127.0.0.1:8000/emotion", {
      text: message,
    });

    // 3️⃣ Call Sentiment ML API
    const sentimentRes = await axios.post("http://127.0.0.1:8000/sentiment", {
      text: message,
    });

    // 4️⃣ Call Response Engine API
    const responseRes = await axios.post("http://127.0.0.1:8000/respond", {
      severity,
      emotion: emotionRes.data.emotion,
      sentiment: sentimentRes.data.sentiment,
    });

    // 5️⃣ Send final chatbot response
    res.json(responseRes.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Chatbot error" });
  }
};
