const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middleware/auth');

// GET all trips for logged in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM trips WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single trip
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM trips WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE trip
router.post('/', verifyToken, async (req, res) => {
  const { name, description, start_date, end_date, budget } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO trips (user_id, name, description, start_date, end_date, budget) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [req.user.id, name, description, start_date, end_date, budget]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE trip
router.put('/:id', verifyToken, async (req, res) => {
  const { name, description, start_date, end_date, budget } = req.body;
  try {
    const result = await pool.query(
      'UPDATE trips SET name=$1, description=$2, start_date=$3, end_date=$4, budget=$5 WHERE id=$6 AND user_id=$7 RETURNING *',
      [name, description, start_date, end_date, budget, req.params.id, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE trip
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM trips WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Trip deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;