const db = require("../config/db");

// ====================================
// GET DASHBOARD ANALYTICS
// ====================================

exports.getDashboardAnalytics = async (req, res) => {
  try {
    // TOTAL STUDENTS

    const studentsQuery = `
  SELECT COUNT(*) AS totalStudents

  FROM users u

  JOIN user_roles ur
    ON u.user_id = ur.user_id

  JOIN roles r
    ON ur.role_id = r.role_id

  WHERE r.role_name = 'student'
`;

    // TOTAL BATCHES

    const batchesQuery = "SELECT COUNT(*) AS totalBatches FROM batches";

    // TOTAL FEES COLLECTED

    const feesCollectedQuery = `
      SELECT IFNULL(SUM(amount), 0) AS totalFees
      FROM payments
      WHERE payment_status = 'verified'
    `;

    // PENDING FEES

    const pendingFeesQuery = `
      SELECT IFNULL(SUM(amount), 0) AS pendingFees
      FROM payments
      WHERE payment_status != 'verified'
    `;

    // TODAY ATTENDANCE

    const todayAttendanceQuery = `
      SELECT COUNT(*) AS todayAttendance
      FROM attendance
      WHERE date = CURDATE()
      AND status = 'present'
    `;

    // ATTENDANCE %

    const attendanceQuery = `
      SELECT 
        ROUND(
          (
            SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END)
            /
            COUNT(*)
          ) * 100,
          2
        ) AS attendancePercent
      FROM attendance
    `;

    db.query(studentsQuery, (err1, students) => {
      if (err1) {
        return res.status(500).json({
          error: err1.message,
        });
      }

      db.query(batchesQuery, (err2, batches) => {
        if (err2) {
          return res.status(500).json({
            error: err2.message,
          });
        }

        db.query(feesCollectedQuery, (err3, fees) => {
          if (err3) {
            return res.status(500).json({
              error: err3.message,
            });
          }

          db.query(pendingFeesQuery, (err4, pending) => {
            if (err4) {
              return res.status(500).json({
                error: err4.message,
              });
            }

            db.query(todayAttendanceQuery, (err5, todayAttendance) => {
              if (err5) {
                return res.status(500).json({
                  error: err5.message,
                });
              }

              db.query(attendanceQuery, (err6, attendance) => {
                if (err6) {
                  return res.status(500).json({
                    error: err6.message,
                  });
                }

                res.json({
                  totalStudents: students[0].totalStudents,

                  totalBatches: batches[0].totalBatches,

                  totalFees: fees[0].totalFees,

                  pendingFees: pending[0].pendingFees,

                  todayAttendance: todayAttendance[0].todayAttendance,

                  attendancePercent: attendance[0]?.attendancePercent || 0,
                });
              });
            });
          });
        });
      });
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
