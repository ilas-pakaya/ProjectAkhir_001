const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('node:crypto'); // Menggunakan node:crypto agar tidak konflik

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const userQuery = 'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email';
    const newUser = await pool.query(userQuery, [name, email, hashedPassword]);

    const apiKey = 'rsp_' + crypto.randomBytes(16).toString('hex');
    await pool.query('INSERT INTO api_keys (user_id, key) VALUES ($1, $2)', [newUser.rows[0].id, apiKey]);

    res.status(201).json({
      message: 'Registrasi berhasil',
      user: newUser.rows[0],
      api_key: apiKey
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }

    const user = userResult.rows[0];
    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'secret123',
      { expiresIn: process.env.JWT_EXPIRES || '1d' }
    );

    res.json({ message: 'Login berhasil', token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    
    const userQuery = 'SELECT id, name, email, created_at FROM users WHERE id = $1';
    const keysQuery = 'SELECT id, key, name, is_active, created_at FROM api_keys WHERE user_id = $1';

    const user = await pool.query(userQuery, [userId]);
    const keys = await pool.query(keysQuery, [userId]);

    res.json({
      user: user.rows[0],
      api_keys: keys.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const generateApiKey = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized: ID User tidak ditemukan dalam token' });
    }

    const newKey = 'rsp_' + crypto.randomBytes(16).toString('hex');
    const keyName = req.body.name || 'default';

    await pool.query(
      'INSERT INTO api_keys (user_id, key, name) VALUES ($1, $2, $3)',
      [userId, newKey, keyName]
    );

    res.status(201).json({ message: 'API Key berhasil dibuat', api_key: newKey });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllRecipes = async (req, res) => {
  try {
    const { search, region, category } = req.query;
    let query = `
      SELECT r.id, r.name, r.origin_region, r.cooking_time_minutes, r.servings, 
             r.difficulty, r.description, r.ingredients, r.instructions, c.name as category_name
      FROM recipes r
      JOIN categories c ON r.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      query += ` AND r.name ILIKE $${params.length}`;
    }
    if (region) {
      params.push(`%${region}%`);
      query += ` AND r.origin_region ILIKE $${params.length}`;
    }
    if (category) {
      params.push(`%${category}%`);
      query += ` AND c.name ILIKE $${params.length}`;
    }

    const { rows } = await pool.query(query, params);

    res.json({
      status: 'success',
      accessed_by: req.developer ? req.developer.email : 'Public/Key Access',
      total_data: rows.length,
      data: rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  generateApiKey,
  getAllRecipes
};