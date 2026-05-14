const db = require("../config/db");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

// CREATE
exports.createStudent = async (req, res) => {
  const { name, phone, password, email } = req.body;

  if (!name || !phone || !password) {
    return res
      .status(400)
      .json({ message: "Name, phone and password required" });
  }

  try {
    const checkQuery = `SELECT * FROM users WHERE phone = ? OR email = ?`;

    db.query(checkQuery, [phone, email], async (err, existing) => {
      if (err) return res.status(500).json({ error: err.message });

      if (existing.length > 0) {
        return res.status(400).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const userId = uuidv4();

      const insertUserQuery = `
        INSERT INTO users (user_id, name, email, phone, password, is_active)
        VALUES (?, ?, ?, ?, ?, TRUE)
      `;

      db.query(
        insertUserQuery,
        [userId, name, email, phone, hashedPassword],
        (err1) => {
          if (err1) return res.status(500).json({ error: err1.message });

          const roleQuery = `
            INSERT INTO user_roles (user_id, role_id)
            VALUES (?, 2)
          `;

          db.query(roleQuery, [userId], (err2) => {
            if (err2) return res.status(500).json({ error: err2.message });

            res.status(201).json({
              message: "Student created successfully",
              userId,
            });
          });
        },
      );
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL
exports.getAllStudents = (req, res) => {
  const query = `
    SELECT 
      u.user_id, 
      u.name, 
      u.email, 
      u.phone, 
      u.batch_id,
      u.is_active,
      b.name AS batch_name
    FROM users u
    JOIN user_roles ur ON u.user_id = ur.user_id
    JOIN roles r ON ur.role_id = r.role_id
    LEFT JOIN batches b ON u.batch_id = b.batch_id
    WHERE r.role_name = 'student'
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(results);
  });
};

// UPDATE
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, phone, email } = req.body;

  if (!name || !phone || !email) {
    return res.status(400).json({ message: "All fields required" });
  }

  const query = `
    UPDATE users
    SET name = ?, phone = ?, email = ?
    WHERE user_id = ?
  `;

  db.query(query, [name, phone, email, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student updated successfully" });
  });
};

// DEACTIVATE
exports.deactivateStudent = (req, res) => {
  const { id } = req.params;

  const query = `
    UPDATE users
SET
  is_active = FALSE,
  batch_id = NULL
WHERE user_id = ?
  `;

  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ message: "Student deactivated" });
  });
};

// ACTIVATE
exports.activateStudent = (req, res) => {
  const { id } = req.params;

  const query = `
    UPDATE users
    SET is_active = TRUE
    WHERE user_id = ?
  `;

  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ message: "Student activated" });
  });
};

//GET USER PROFILE
exports.getMe = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      u.name,
      u.email,
      u.phone,
      b.name AS batch_name,
      b.start_time,
      b.end_time
    FROM users u
    LEFT JOIN batches b ON u.batch_id = b.batch_id
    WHERE u.user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result[0]);
  });
};
