const db = require("../config/db");

//mark attendance
exports.markAttendance = (req, res) => {
  const userId = req.user.id; // from JWT
  const { latitude, longitude } = req.body;

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Location required" });
  }

  const userQuery = `
    SELECT u.batch_id, b.start_time, b.end_time, b.latitude, b.longitude
    FROM users u
    JOIN batches b ON u.batch_id = b.batch_id
    WHERE u.user_id = ?
  `;

  db.query(userQuery, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.length === 0) {
      return res.status(400).json({ message: "User not assigned to batch" });
    }

    const batch = result[0];

    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 8);

    if (currentTime < batch.start_time || currentTime > batch.end_time) {
      return res.status(400).json({ message: "Outside batch timing" });
    }

    const distance = getDistance(
      latitude,
      longitude,
      batch.latitude,
      batch.longitude,
    );

    if (distance > 100) {
      return res.status(400).json({ message: "You are too far from location" });
    }

    const today = new Date().toISOString().split("T")[0];

    const checkQuery = `
      SELECT * FROM attendance
      WHERE user_id = ? AND date = ?
    `;

    db.query(checkQuery, [userId, today], (err2, existing) => {
      if (err2) return res.status(500).json({ error: err2.message });

      if (existing.length > 0) {
        return res.status(400).json({ message: "Attendance already marked" });
      }

      const insertQuery = `
        INSERT INTO attendance (user_id, date, latitude, longitude)
        VALUES (?, ?, ?, ?)
      `;

      db.query(insertQuery, [userId, today, latitude, longitude], (err3) => {
        if (err3) return res.status(500).json({ error: err3.message });

        res.json({ message: "Attendance marked successfully" });
      });
    });
  });
};

//distance calculation
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371e3;
  const toRad = (x) => (x * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}
