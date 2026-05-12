const cron = require("node-cron");
const db = require("../config/db");

// Every day at 11:59 PM
cron.schedule("59 23 * * *", () => {
  console.log("Running auto absent cron...");

  // Get all students
  const studentQuery = `
    SELECT user_id
    FROM users
    WHERE is_active = TRUE
  `;

  db.query(studentQuery, (err, students) => {
    if (err) {
      console.log(err);
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    students.forEach((student) => {
      const checkQuery = `
        SELECT *
        FROM attendance
        WHERE user_id = ? AND date = ?
      `;

      db.query(checkQuery, [student.user_id, today], (err2, existing) => {
        if (err2) {
          console.log(err2);
          return;
        }

        // If attendance not marked
        if (existing.length === 0) {
          const insertQuery = `
              INSERT INTO attendance (user_id, date, status)
              VALUES (?, ?, 'absent')
            `;

          db.query(insertQuery, [student.user_id, today], (err3) => {
            if (err3) {
              console.log(err3);
              return;
            }

            console.log(`Absent marked for ${student.user_id}`);
          });
        }
      });
    });
  });
});
