const db = require("../config/db");
const { sendSMS } = require("../services/smsService");

exports.sendFeeReminder = (req, res) => {
  const { payment_id } = req.body;

  if (!payment_id) {
    return res.status(400).json({ message: "payment_id is required" });
  }

  const query = `
    SELECT u.phone, u.name, f.amount, f.month, f.year
    FROM payments p
    JOIN users u ON p.user_id = u.user_id
    JOIN fees f ON p.fee_id = f.fees_id
    WHERE p.payment_id = ?
  `;

  db.query(query, [payment_id], async (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.length === 0) {
      return res.status(404).json({ message: "Payment not found" });
    }

    const { phone, name, amount, month, year } = result[0];

    // ✅ Clean number (VERY IMPORTANT)
    const cleanNumber = phone.replace(/\D/g, "").slice(-10);

    console.log("📞 RAW PHONE:", phone);
    console.log("📞 CLEAN PHONE:", cleanNumber);

    const message = `Hi ${name}, your fee of ₹${amount} for ${month}/${year} is pending.`;

    try {
      await sendSMS(cleanNumber, message);

      res.json({
        message: "SMS sent successfully",
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to send SMS",
      });
    }
  });
};
