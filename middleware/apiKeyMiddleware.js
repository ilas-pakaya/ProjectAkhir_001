const pool = require('../config/db');

module.exports = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({ error: 'Header x-api-key wajib disertakan' });
  }

  try {
    const query = `
      SELECT k.key, u.id as user_id, u.email 
      FROM api_keys k 
      JOIN users u ON k.user_id = u.id 
      WHERE k.key = $1 AND k.is_active = true
    `;
    const { rows } = await pool.query(query, [apiKey]);

    if (rows.length === 0) {
      return res.status(403).json({ error: 'API Key tidak valid atau tidak aktif' });
    }

    req.developer = rows[0];
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};