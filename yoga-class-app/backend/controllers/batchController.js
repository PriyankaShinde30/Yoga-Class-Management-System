const db = require("../config/db");

//create batch
exports.createBatch = (req, res) => {
  const { name, start_time, end_time, max_capacity, latitude, longitude } =
    req.body;

  if (!name || !start_time || !end_time || !max_capacity) {
    return res.status(400).json({ message: "All fields required" });
  }

  const query = `
    INSERT INTO batches (name, start_time, end_time, max_capacity, latitude, longitude)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [name, start_time, end_time, max_capacity, latitude, longitude],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      res.status(201).json({
        message: "Batch created successfully",
        batchId: result.insertId,
      });
    },
  );
};

//get all batches
exports.getAllBatches = (req, res) => {
  const query = `
  SELECT 
    b.*,

    COUNT(u.user_id) AS student_count

  FROM batches b

  LEFT JOIN users u
    ON b.batch_id = u.batch_id

  GROUP BY b.batch_id

  ORDER BY b.created_at DESC
`;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(results);
  });
};

//assign batch
exports.assignStudentToBatch = (req, res) => {
  const { studentId, batchId } = req.body;

  if (!studentId || !batchId) {
    return res.status(400).json({ message: "studentId and batchId required" });
  }

  const countQuery = `
    SELECT COUNT(*) AS count
    FROM users
    WHERE batch_id = ? AND is_active = TRUE
  `;

  db.query(countQuery, [batchId], (err, countResult) => {
    if (err) return res.status(500).json({ error: err.message });

    const currentCount = countResult[0].count;

    // 🔍 Get max capacity
    const capacityQuery = `SELECT max_capacity FROM batches WHERE batch_id = ?`;

    db.query(capacityQuery, [batchId], (err2, capResult) => {
      if (err2) return res.status(500).json({ error: err2.message });

      if (capResult.length === 0) {
        return res.status(404).json({ message: "Batch not found" });
      }

      const maxCapacity = capResult[0].max_capacity;

      if (currentCount >= maxCapacity) {
        return res.status(400).json({ message: "Batch is full" });
      }

      const updateQuery = `
        UPDATE users
        SET batch_id = ?
        WHERE user_id = ?
      `;

      db.query(updateQuery, [batchId, studentId], (err3) => {
        if (err3) return res.status(500).json({ error: err3.message });

        res.json({ message: "Student assigned to batch successfully" });
      });
    });
  });
};

exports.deleteBatch = (req, res) => {
  const { id } = req.params;

  const query = `
    DELETE FROM batches
    WHERE batch_id = ?
  `;

  db.query(query, [id], (err) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Batch deleted successfully",
    });
  });
};

exports.updateBatch = (req, res) => {
  const { id } = req.params;

  const { name, start_time, end_time } = req.body;

  const query = `
    UPDATE batches

    SET
      name = ?,
      start_time = ?,
      end_time = ?

    WHERE batch_id = ?
  `;

  db.query(query, [name, start_time, end_time, id], (err) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Batch updated successfully",
    });
  });
};
