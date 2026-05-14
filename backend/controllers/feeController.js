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
exports.getFees = (req, res) => {
  const query = `
    SELECT
      p.payment_id,
      p.user_id,
      p.batch_id,
      p.amount,
      p.payment_status,
      p.payment_date,
      p.paid_at,

      u.name AS student_name,

      b.name AS batch_name

    FROM payments p

    JOIN users u
      ON p.user_id = u.user_id

    LEFT JOIN batches b
      ON p.batch_id = b.batch_id

    ORDER BY p.payment_date DESC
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
  console.log(req.body);
  const { payment_id } = req.body;

  if (!payment_id) {
    return res.status(400).json({
      message: "payment_id required",
    });
  }

  const updateQuery = `
    UPDATE payments

    SET
      payment_status = 'verified',
      paid_at = NOW()

    WHERE payment_id = ?
  `;

  db.query(updateQuery, [payment_id], (err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json({
      message: "Payment verified",
    });
  });
};

// =========================
// STUDENT FEES
// =========================

exports.getStudentFees = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT
      p.payment_id,
      p.amount,
      p.payment_status,
      p.payment_date,
      p.paid_at,

      b.name AS batch_name

    FROM payments p

    LEFT JOIN batches b
      ON p.batch_id = b.batch_id

    WHERE p.user_id = ?

    ORDER BY p.payment_date DESC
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
