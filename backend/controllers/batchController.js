const db = require("../config/db");

// ====================================
// CREATE BATCH
// ====================================

exports.createBatch = (req, res) => {
  const {
    name,
    start_time,
    end_time,
    max_capacity,
    latitude,
    longitude,
    monthly_fee,
  } = req.body;

  // VALIDATION

  if (!name || !start_time || !end_time || !max_capacity || !monthly_fee) {
    return res.status(400).json({
      message: "All fields required",
    });
  }

  // INSERT BATCH

  const query = `
    INSERT INTO batches (
      name,
      start_time,
      end_time,
      max_capacity,
      latitude,
      longitude,
      monthly_fee
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      name,
      start_time,
      end_time,
      max_capacity,
      latitude,
      longitude,
      monthly_fee,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.status(201).json({
        message: "Batch created successfully",
        batchId: result.insertId,
      });
    },
  );
};

// ====================================
// GET ALL BATCHES
// ====================================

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
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(results);
  });
};

// ====================================
// ASSIGN STUDENT TO BATCH
// ====================================

// ====================================
// ASSIGN STUDENT TO BATCH
// ====================================

exports.assignStudentToBatch = (req, res) => {
  const { studentId, batchId } = req.body;

  // ====================================
  // VALIDATION
  // ====================================

  if (!studentId || !batchId) {
    return res.status(400).json({
      message: "studentId and batchId required",
    });
  }

  // ====================================
  // CHECK STUDENT ACTIVE STATUS
  // ====================================

  const activeQuery = `
    SELECT is_active, batch_id
    FROM users
    WHERE user_id = ?
  `;

  db.query(activeQuery, [studentId], (activeErr, activeResult) => {
    if (activeErr) {
      return res.status(500).json({
        error: activeErr.message,
      });
    }

    if (activeResult.length === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    // ====================================
    // STUDENT INACTIVE
    // ====================================

    if (!activeResult[0].is_active) {
      return res.status(400).json({
        message: "Inactive student cannot be assigned",
      });
    }

    // ====================================
    // ALREADY ASSIGNED TO SAME BATCH
    // ====================================

    if (activeResult[0].batch_id == batchId) {
      return res.status(400).json({
        message: "Student already assigned to this batch",
      });
    }

    // ====================================
    // CHECK CURRENT CAPACITY
    // ====================================

    const countQuery = `
        SELECT COUNT(*) AS count
        FROM users
        WHERE
          batch_id = ?
          AND is_active = TRUE
      `;

    db.query(countQuery, [batchId], (countErr, countResult) => {
      if (countErr) {
        return res.status(500).json({
          error: countErr.message,
        });
      }

      const currentCount = countResult[0].count;

      // ====================================
      // GET BATCH DETAILS
      // ====================================

      const batchQuery = `
            SELECT
              max_capacity,
              monthly_fee
            FROM batches
            WHERE batch_id = ?
          `;

      db.query(batchQuery, [batchId], (batchErr, batchResult) => {
        if (batchErr) {
          return res.status(500).json({
            error: batchErr.message,
          });
        }

        if (batchResult.length === 0) {
          return res.status(404).json({
            message: "Batch not found",
          });
        }

        const maxCapacity = batchResult[0].max_capacity;

        const amount = batchResult[0].monthly_fee;

        // ====================================
        // BATCH FULL
        // ====================================

        if (currentCount >= maxCapacity) {
          return res.status(400).json({
            message: "Batch is full",
          });
        }

        // ====================================
        // ASSIGN STUDENT
        // ====================================

        const updateQuery = `
                UPDATE users
                SET batch_id = ?
                WHERE user_id = ?
              `;

        db.query(updateQuery, [batchId, studentId], (updateErr) => {
          if (updateErr) {
            return res.status(500).json({
              error: updateErr.message,
            });
          }

          // ====================================
          // CREATE PAYMENT
          // ====================================

          const paymentQuery = `
                    INSERT INTO payments (
                      user_id,
                      batch_id,
                      amount,
                      payment_status,
                      payment_date
                    )
                    VALUES (?, ?, ?, 'pending', NOW())
                  `;

          db.query(paymentQuery, [studentId, batchId, amount], (paymentErr) => {
            if (paymentErr) {
              return res.status(500).json({
                error: paymentErr.message,
              });
            }

            res.json({
              message: "Student assigned successfully",
            });
          });
        });
      });
    });
  });
};

// ====================================
// DELETE BATCH
// ====================================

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

// ====================================
// UPDATE BATCH
// ====================================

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
