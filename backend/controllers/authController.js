const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  try {
    const { username, password, full_name, birth_date, role, school_id, class_id, phone_number } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [result] = await db.query(
      `INSERT INTO users (username, password, full_name, birth_date, role, school_id, class_id, phone_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [username, hashedPassword, full_name, birth_date, role, school_id || null, class_id || null, phone_number || null]
    );

    res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    if (!JWT_SECRET) return res.status(500).json({ message: 'JWT secret not configured' });
    const { username, birth_date, password } = req.body; // Students use username (NIS) & birth_date; teachers use password
    
    let query = `SELECT * FROM users WHERE username = ?`;
    const [rows] = await db.query(query, [username]);
    
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });
    
    const user = rows[0];

    if (user.role === 'student') {
      // For student, verify birth_date (YYYY-MM-DD format match)
      const d = new Date(user.birth_date);
      const dbBirthDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (dbBirthDate !== birth_date) {
        return res.status(401).json({ message: 'Invalid NIS or birth date' });
      }
    } else {
      // For teachers/admin, verify password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role, school_id: user.school_id, class_id: user.class_id },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        role: user.role,
        school_id: user.school_id,
        class_id: user.class_id
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
