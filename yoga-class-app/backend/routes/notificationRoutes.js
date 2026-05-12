const express = require("express");
const router = express.Router();

const {
  getMyNotifications,
  markAsRead,
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");

// =========================
// GET MY NOTIFICATIONS
// =========================

router.get("/my", authMiddleware, getMyNotifications);

// =========================
// MARK AS READ
// =========================

router.put("/:id/read", authMiddleware, markAsRead);

module.exports = router;
