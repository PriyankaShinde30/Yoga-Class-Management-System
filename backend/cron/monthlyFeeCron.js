const cron = require("node-cron");

const db = require("../config/db");

// ====================================
// MONTHLY PAYMENT GENERATION
// ====================================

cron.schedule("0 0 1 * *", () => {
  console.log("Running monthly payment cron...");

  // ====================================
  // GET ACTIVE STUDENTS
  // ====================================

  const studentQuery = `
    SELECT
      u.user_id,
      u.batch_id,
      b.monthly_fee

    FROM users u

    JOIN batches b
      ON u.batch_id = b.batch_id

    WHERE
      u.batch_id IS NOT NULL
      AND u.is_active = TRUE
  `;

  db.query(studentQuery, (err, students) => {
    if (err) {
      console.log(err);

      return;
    }

    const currentDate = new Date();

    const month = currentDate.getMonth() + 1;

    const year = currentDate.getFullYear();

    students.forEach((student) => {
      // ====================================
      // CHECK EXISTING PAYMENT
      // ====================================

      const checkQuery = `
        SELECT *
        FROM payments
        WHERE
          user_id = ?
          AND MONTH(payment_date) = ?
          AND YEAR(payment_date) = ?
      `;

      db.query(
        checkQuery,
        [student.user_id, month, year],
        (checkErr, existing) => {
          if (checkErr) {
            console.log(checkErr);

            return;
          }

          // ALREADY EXISTS

          if (existing.length > 0) {
            return;
          }

          // ====================================
          // CREATE MONTHLY PAYMENT
          // ====================================

          const insertQuery = `
            INSERT INTO payments (
              user_id,
              amount,
              payment_status,
              payment_date
            )
            VALUES (?, ?, 'pending', NOW())
          `;

          db.query(
            insertQuery,
            [student.user_id, student.monthly_fee],
            (insertErr) => {
              if (insertErr) {
                console.log(insertErr);

                return;
              }

              console.log(`Payment created for student ${student.user_id}`);
            },
          );
        },
      );
    });
  });
});
