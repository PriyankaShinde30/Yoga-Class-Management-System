const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
  const { phone, password } = req.body;

  const query = `
    SELECT 
      u.*, 
      r.role_name 
      
    FROM users u

    LEFT JOIN user_roles ur
      ON u.user_id = ur.user_id

    LEFT JOIN roles r
      ON ur.role_id = r.role_id

    WHERE u.phone = ?
  `;

  db.query(query, [phone], async (err, results) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    const roles = results.map((r) => r.role_name).filter(Boolean);

    const token = jwt.sign(
      {
        id: user.user_id,
        roles,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d",
      },
    );

    res.json({
      message: "Login successful",

      token,

      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        roles,
      },
    });
  });
};
