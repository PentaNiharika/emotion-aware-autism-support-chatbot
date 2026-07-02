const express = require("express");
const { screenAutism } = require("../controllers/autismController");

const router = express.Router();

router.post("/screen", screenAutism);

module.exports = router;
