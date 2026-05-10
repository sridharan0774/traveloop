const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all cities
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM cities ORDER BY popularity DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SEARCH cities
router.get('/search', async (req, res) => {
  const { q } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM cities WHERE name ILIKE $1 OR country ILIKE $1',
      [`%${q}%`]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;