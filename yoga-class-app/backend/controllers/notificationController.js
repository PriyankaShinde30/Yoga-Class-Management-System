const db = require("../config/db");

// =========================
// GET MY NOTIFICATIONS
// =========================

exports.getMyNotifications = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT *
    FROM notifications
    WHERE user_id = ?
    ORDER BY sent_at DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(results);
  });
};

// =========================
// MARK AS READ
// =========================

exports.markAsRead = (req, res) => {
  const { id } = req.params;

  const query = `
    UPDATE notifications
    SET is_read = TRUE
    WHERE notification_id = ?
  `;

  db.query(query, [id], (err) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Notification marked as read",
    });
  });
};
