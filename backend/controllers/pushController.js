const db = require("../config/db");

// =========================
// SAVE EXPO PUSH TOKEN
// =========================

exports.savePushToken = (req, res) => {
  const userId = req.user.id;

  const { token } = req.body;

  if (!token) {
    return res.status(400).json({
      message: "Token required",
    });
  }

  const query = `
    UPDATE users
    SET expo_push_token = ?
    WHERE user_id = ?
  `;

  db.query(query, [token, userId], (err) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Push token saved",
    });
  });
};
