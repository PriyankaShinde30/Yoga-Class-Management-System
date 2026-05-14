const express = require("express");

const router = express.Router();

const db = require("../config/db");

const authMiddleware = require("../middleware/authMiddleware");

const {
  getDistanceFromLatLonInMeters,
} = require("../utils/distanceCalculator");

// =========================
// MARK ATTENDANCE
// =========================

router.post("/mark", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const { latitude, longitude } = req.body;

  // =========================
  // VALIDATE LOCATION
  // =========================

  if (!latitude || !longitude) {
    return res.status(400).json({
      message: "Location required",
    });
  }

  // =========================
  // GET STUDENT BATCH TIMING
  // =========================

  const batchQuery = `
    SELECT
      b.start_time,
      b.end_time

    FROM users u

    JOIN batches b
      ON u.batch_id = b.batch_id

    WHERE u.user_id = ?
  `;

  db.query(batchQuery, [userId], (batchErr, batchResult) => {
    if (batchErr) {
      return res.status(500).json({
        error: batchErr.message,
      });
    }

    // =========================
    // NO BATCH ASSIGNED
    // =========================

    if (batchResult.length === 0) {
      return res.status(400).json({
        message: "No batch assigned",
      });
    }

    // =========================
    // CURRENT TIME
    // =========================

    const now = new Date();

    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    // =========================
    // START TIME
    // =========================

    const [startHour, startMinute] = batchResult[0].start_time.split(":");

    const startMinutes = parseInt(startHour) * 60 + parseInt(startMinute);

    // =========================
    // END TIME
    // =========================

    const [endHour, endMinute] = batchResult[0].end_time.split(":");

    const endMinutes = parseInt(endHour) * 60 + parseInt(endMinute);

    // =========================
    // OUTSIDE BATCH TIME
    // =========================

    if (currentMinutes < startMinutes || currentMinutes > endMinutes) {
      return res.status(403).json({
        message: "Attendance allowed only during batch timing",
      });
    }

    // =========================
    // YOGA CENTER LOCATION
    // =========================

    const centerLat = 19.07301;

    const centerLng = 72.877997;

    // =========================
    // ALLOWED RADIUS
    // =========================

    const allowedRadius = 100;

    // =========================
    // CALCULATE DISTANCE
    // =========================

    const distance = getDistanceFromLatLonInMeters(
      latitude,
      longitude,
      centerLat,
      centerLng,
    );

    // =========================
    // TOO FAR
    // =========================

    if (distance > allowedRadius) {
      return res.status(403).json({
        message: "You are too far from yoga center",
      });
    }

    // =========================
    // MARK ATTENDANCE
    // =========================

    const attendanceQuery = `
      INSERT INTO attendance (
        user_id,
        date,
        status
      )
      VALUES (
        ?, CURDATE(), 'present'
      )
    `;

    db.query(attendanceQuery, [userId], (err) => {
      if (err) {
        // =========================
        // DUPLICATE ATTENDANCE
        // =========================

        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({
            message: "Already marked today",
          });
        }

        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Attendance marked successfully",
      });
    });
  });
});

// =========================
// GET ATTENDANCE LIST
// =========================

router.get("/", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT *
    FROM attendance

    WHERE user_id = ?

    ORDER BY date DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(results);
  });
});

// =========================
// GET ATTENDANCE PERCENT
// =========================

router.get("/percent", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
    (
      SUM(status='present')
      / COUNT(*)
    ) * 100 AS percent

    FROM attendance

    WHERE user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      percent: result[0].percent || 0,
    });
  });
});

module.exports = router;
