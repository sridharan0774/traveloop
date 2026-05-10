const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middleware/auth');

// GET all stops for a trip
router.get('/:tripId', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM trip_stops WHERE trip_id = $1 ORDER BY stop_order',
      [req.params.tripId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD stop to trip
router.post('/', verifyToken, async (req, res) => {
  const { trip_id, city_name, start_date, end_date, stop_order } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO trip_stops (trip_id, city_name, start_date, end_date, stop_order) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [trip_id, city_name, start_date, end_date, stop_order]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE stop
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await pool.query('DELETE FROM trip_stops WHERE id=$1', [req.params.id]);
    res.json({ message: 'Stop deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;