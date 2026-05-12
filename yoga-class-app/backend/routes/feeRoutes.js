const express = require("express");
const router = express.Router();

const {
  createFee,
  getAllStudentFees,
  markFeePaid,
  getStudentFees,
} = require("../controllers/feeController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =========================
// ADMIN ROUTES
// =========================

// CREATE FEE
router.post("/", authMiddleware, roleMiddleware("admin"), createFee);

// ALL STUDENT FEES
router.get("/", authMiddleware, roleMiddleware("admin"), getAllStudentFees);

// VERIFY PAYMENT
router.post("/pay", authMiddleware, roleMiddleware("admin"), markFeePaid);

// =========================
// STUDENT ROUTES
// =========================

// STUDENT FEES
router.get("/my", authMiddleware, getStudentFees);

module.exports = router;
