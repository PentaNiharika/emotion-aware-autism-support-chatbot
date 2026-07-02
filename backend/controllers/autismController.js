const axios = require("axios");

const screenAutism = async (req, res) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/predict",
      req.body
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("ML API error:", error.message);
    res.status(500).json({
      error: "Autism screening failed",
      details: error.message,
    });
  }
};

module.exports = { screenAutism };
