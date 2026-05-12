const express = require("express");
const router = express.Router();
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

//MARK attendance (already exists)
router.post("/mark", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const query = `
    INSERT INTO attendance (user_id, date, status)
    VALUES (?, CURDATE(), 'present')
  `;

  db.query(query, [userId], (err) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Already marked today" });
      }
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Attendance marked" });
  });
});

//GET attendance list
router.get("/", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT * FROM attendance
    WHERE user_id = ?
    ORDER BY date DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//GET attendance %
router.get("/percent", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      (SUM(status='present') / COUNT(*)) * 100 AS percent
    FROM attendance
    WHERE user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ percent: result[0].percent || 0 });
  });
});

module.exports = router;
