const db = require("../config/db");

// =========================
// CREATE MONTHLY FEE
// =========================

exports.createFee = (req, res) => {
  const { batch_id, month, year, amount, due_date } = req.body;

  if (!batch_id || !month || !year || !amount) {
    return res.status(400).json({
      message: "All fields required",
    });
  }

  const query = `
    INSERT INTO fees (
      batch_id,
      month,
      year,
      amount,
      due_date
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [batch_id, month, year, amount, due_date], (err) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          message: "Fee already exists for this month",
        });
      }

      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Fee created successfully",
    });
  });
};

// =========================
// GET ALL STUDENT FEES
// =========================

exports.getAllStudentFees = (req, res) => {
  const query = `
SELECT

  u.user_id,
  u.name AS student_name,

  b.name AS batch_name,

  f.fees_id,
  f.amount,

  p.payment_id,
  p.paid_at,

  CASE
    WHEN p.payment_status = 'verified'
    THEN 'verified'

    ELSE 'pending'
  END AS payment_status

FROM users u

INNER JOIN batches b
  ON u.batch_id = b.batch_id

INNER JOIN fees f
  ON b.batch_id = f.batch_id

LEFT JOIN payments p
  ON u.user_id = p.user_id
  AND f.fees_id = p.fee_id

WHERE
  u.is_active = 1

ORDER BY u.name ASC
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

// =========================
// ADMIN VERIFY PAYMENT
// =========================

exports.markFeePaid = (req, res) => {
  const { user_id, fee_id, amount } = req.body;

  if (!user_id || !fee_id) {
    return res.status(400).json({
      message: "user_id and fee_id required",
    });
  }

  const checkQuery = `
    SELECT *
    FROM payments
    WHERE user_id = ? AND fee_id = ?
  `;

  db.query(checkQuery, [user_id, fee_id], (err, existing) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    // UPDATE EXISTING
    if (existing.length > 0) {
      const updateQuery = `
      UPDATE payments

      SET
      payment_status = 'verified',
      paid_at = NOW()

      WHERE user_id = ? AND fee_id = ?
      `;
      db.query(updateQuery, [user_id, fee_id], (err2) => {
        if (err2) {
          return res.status(500).json({
            error: err2.message,
          });
        }

        return res.json({
          message: "Payment verified",
        });
      });
    }

    // CREATE NEW
    else {
      const insertQuery = `
      INSERT INTO payments (
        user_id,
        fee_id,
        amount,
        payment_status,
        paid_at
      )
      VALUES (
        ?, ?, ?, 'verified', NOW()
      )
      `;

      db.query(insertQuery, [user_id, fee_id, amount], (err3) => {
        if (err3) {
          return res.status(500).json({
            error: err3.message,
          });
        }

        return res.json({
          message: "Payment added",
        });
      });
    }
  });
};

// =========================
// STUDENT FEES
// =========================

exports.getStudentFees = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      f.*,

      p.payment_id,
      p.payment_status,
      p.payment_date

    FROM users u

    JOIN fees f
      ON u.batch_id = f.batch_id

    LEFT JOIN payments p
      ON p.user_id = u.user_id
      AND p.fee_id = f.fees_id

    WHERE u.user_id = ?

    ORDER BY f.year DESC, f.month DESC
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
