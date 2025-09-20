const pool = require('../config/database');

exports.followUser = async (req, res) => {
  const { email } = req.body; // ← Email del usuario que QUIERE seguir
  const { userId } = req.params; // ← ID del usuario al que se quiere seguir

  if (!email) {
    return res.status(400).json({ error: 'Email es requerido' });
  }

  try {
    const followerResult = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (followerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario que sigue no encontrado' });
    }

    const followerId = followerResult.rows[0].id;

    await pool.query(
      'INSERT INTO follows (follower_id, followee_id) VALUES ($1, $2)',
      [followerId, userId]
    );

    res.json({ message: 'Ahora sigues a este usuario' });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ error: 'Ya sigues a este usuario' });
    }
    res.status(500).json({ error: err.message });
  }
};

exports.unfollowUser = async (req, res) => {
  const { email } = req.body; // ← Email del usuario que QUIERE dejar de seguir
  const { userId } = req.params;

  if (!email) {
    return res.status(400).json({ error: 'Email es requerido' });
  }

  try {
    const followerResult = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (followerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const followerId = followerResult.rows[0].id;

    await pool.query(
      'DELETE FROM follows WHERE follower_id = $1 AND followee_id = $2',
      [followerId, userId]
    );

    res.json({ message: 'Has dejado de seguir a este usuario' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};