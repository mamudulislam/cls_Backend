const express = require("express");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");

const router = express.Router();

// Generate new tokens
router.post("/", (req, res) => {
  const accessToken = generateAccessToken();
  const refreshToken = generateRefreshToken();
  res.json({ accessToken, refreshToken });
});

module.exports = router;
