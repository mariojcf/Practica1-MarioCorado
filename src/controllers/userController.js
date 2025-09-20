const pool = require('../config/database');

exports.getUserInfo = async (req, res) => {
  const { email } = req.query; // ← Recibimos email por query

  if (!email) {
    return res.status(400).json({ error: 'Email es requerido' });
  }

  try {
    const user = await pool.query('SELECT id, email FROM users WHERE email = $1', [email]);
    if (!user.rows.length) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  const { email } = req.body; // ← Email del usuario a eliminar

  if (!email) {
    return res.status(400).json({ error: 'Email es requerido' });
  }

  try {
    const userResult = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const userId = userResult.rows[0].id;

    await pool.query('DELETE FROM users WHERE id = $1', [userId]);
    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};