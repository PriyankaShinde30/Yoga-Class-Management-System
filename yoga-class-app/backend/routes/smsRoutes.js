const express = require("express");
const router = express.Router();

const { sendFeeReminder } = require("../controllers/smsController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/send-reminder",
  authMiddleware,
  roleMiddleware("admin"),
  sendFeeReminder,
);

module.exports = router;
