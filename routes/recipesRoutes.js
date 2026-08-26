const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Pengaturan koneksi PostgreSQL
const { verifyApiKey } = require('../middleware/auth'); // Middleware validasi API Key

/**
 * 1. GET ALL RECIPES (Minimal 50 Data + Filtering)
 * URL: GET /api/v1/recipes
 * Query Params: ?category_id=1&region=Jawa&limit=50
 */
router.get('/recipes', verifyApiKey, async (req, res) => {
  try {
    const { category_id, region, limit = 50 } = req.query;

    let queryText = `
      SELECT r.id, r.name, r.origin_region, r.cooking_time_minutes, 
             r.servings, r.difficulty, r.description, r.ingredients, r.instructions,
             c.name AS category_name
      FROM recipes r
      JOIN categories c ON r.category_id = c.id
    `;

    const params = [];
    const conditions = [];

    // Filter berdasarkan Kategori
    if (category_id) {
      params.push(category_id);
      conditions.push(`r.category_id = $${params.length}`);
    }

    // Filter berdasarkan Daerah Asal
    if (region) {
      params.push(`%${region}%`);
      conditions.push(`r.origin_region ILIKE $${params.length}`);
    }

    // Gabungkan klausa WHERE jika ada filter
    if (conditions.length > 0) {
      queryText += ' WHERE ' + conditions.join(' AND ');
    }

    // Urutkan berdasarkan ID & beri batasan data (default 50)
    params.push(parseInt(limit, 10));
    queryText += ` ORDER BY r.id ASC LIMIT $${params.length}`;

    const { rows } = await db.query(queryText, params);

    res.status(200).json({
      status: 'success',
      total_data: rows.length,
      data: rows
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil daftar resep',
      error: error.message
    });
  }
});

/**
 * 2. GET SINGLE RECIPE BY ID (Ambil Data Resep Satu per Satu)
 * URL: GET /api/v1/recipes/:id
 */
router.get('/recipes/:id', verifyApiKey, async (req, res) => {
  try {
    const { id } = req.params;

    // Validasi: Pastikan parameter ID berupa angka
    if (isNaN(id)) {
      return res.status(400).json({
        status: 'fail',
        message: 'ID resep harus berupa angka yang valid'
      });
    }

    const queryText = `
      SELECT r.id, r.name, r.origin_region, r.cooking_time_minutes, 
             r.servings, r.difficulty, r.description, r.ingredients, r.instructions,
             c.name AS category_name
      FROM recipes r
      JOIN categories c ON r.category_id = c.id
      WHERE r.id = $1
    `;

    const { rows } = await db.query(queryText, [id]);

    // Jika ID tidak ditemukan di PostgreSQL
    if (rows.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: `Resep dengan ID ${id} tidak ditemukan`
      });
    }

    // Mengembalikan objek resep tunggal (bukan array)
    res.status(200).json({
      status: 'success',
      data: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil detail resep',
      error: error.message
    });
  }
});

module.exports = router;