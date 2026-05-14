require("dotenv").config();
require("./cron/attendanceCron");
require("./cron/notificationCron");
require("./cron/monthlyFeeCron");

const express = require("express");
const cors = require("cors");
require("./config/db");

//routes
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const batchRoutes = require("./routes/batchRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const feeRoutes = require("./routes/feeRoutes");
const smsRoutes = require("./routes/smsRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const pushRoutes = require("./routes/pushRoutes");

const app = express();

//middlewares
app.use(express.json());
app.use(cors());

//Test route
app.get("/", (req, res) => {
  res.send("Api is running");
});

//routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/sms", smsRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/push", pushRoutes);

//server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
