const express = require("express");

const router = express.Router();

const { savePushToken } = require("../controllers/pushController");

const authMiddleware = require("../middleware/authMiddleware");

// =========================
// SAVE TOKEN
// =========================

router.post("/token", authMiddleware, savePushToken);

module.exports = router;
