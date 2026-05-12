const cron = require("node-cron");

const db = require("../config/db");

const { sendPushNotification } = require("../utils/sendPushNotification");

// ====================================
// FEE REMINDER CRON
// ====================================

// RUN DAILY AT 9 AM

cron.schedule("0 9 * * *", () => {
  console.log("Running fee reminder cron...");

  const today = new Date().getDate();

  // ONLY RUN ON 5, 10, 25

  if (![5, 10, 25].includes(today)) {
    return;
  }

  // ====================================
  // REMINDER MESSAGE
  // ====================================

  let message = "";

  if (today === 5) {
    message = "Reminder 1: Please pay your monthly fees.";
  }

  if (today === 10) {
    message = "Reminder 2: Your fees are still pending.";
  }

  if (today === 25) {
    message = "Final Reminder: Immediate fee payment required.";
  }

  // ====================================
  // FIND UNPAID STUDENTS
  // ====================================

  const query = `
    SELECT DISTINCT
      u.user_id,
      u.name,
      u.expo_push_token

    FROM users u

    JOIN fees f
      ON u.batch_id = f.batch_id

    LEFT JOIN payments p
      ON p.user_id = u.user_id
      AND p.fee_id = f.fees_id

    WHERE (
      p.payment_status IS NULL
      OR p.payment_status != 'verified'
    )

    AND u.is_active = 1
  `;

  db.query(query, (err, students) => {
    if (err) {
      console.log(err);

      return;
    }

    console.log("Students found:", students);

    students.forEach((student) => {
      const insertQuery = `
        INSERT INTO notifications (
          user_id,
          message,
          type,
          is_read
        )
        VALUES (?, ?, 'fees', FALSE)
      `;

      db.query(insertQuery, [student.user_id, message], async (err2) => {
        if (err2) {
          console.log(err2);

          return;
        }

        console.log(`Notification sent to ${student.name}`);

        // ====================================
        // SEND PUSH NOTIFICATION
        // ====================================

        if (student.expo_push_token) {
          await sendPushNotification(
            student.expo_push_token,
            "Fee Reminder",
            message,
          );
        }
      });
    });
  });
});
