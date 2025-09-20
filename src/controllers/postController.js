const pool = require('../config/database');

// ✅ Crear un nuevo post
exports.createPost = async (req, res) => {
  const { email, content } = req.body;

  if (!email || !content) {
    return res.status(400).json({ error: 'Email y contenido son requeridos' });
  }

  try {
    const userResult = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const userId = userResult.rows[0].id;

    const newPost = await pool.query(
      'INSERT INTO posts (user_id, content) VALUES ($1, $2) RETURNING id, content, created_at',
      [userId, content]
    );

    res.status(201).json(newPost.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Obtener los últimos 10 posts (públicos)
exports.getLatestPosts = async (req, res) => {
  try {
    const posts = await pool.query(`
      SELECT p.id, p.content, p.created_at, u.email as author_email
      FROM posts p
      JOIN users u ON p.user_id = u.id
      ORDER BY p.created_at DESC
      LIMIT 10
    `);
    res.json(posts.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Obtener posts de un usuario específico
exports.getPostsByUser = async (req, res) => {
  const { userId } = req.params;
  try {
    const posts = await pool.query(`
      SELECT p.id, p.content, p.created_at, u.email as author_email
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id = $1
      ORDER BY p.created_at DESC
    `, [userId]);
    res.json(posts.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Obtener posts de usuarios seguidos
exports.getFollowedPosts = async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'Email es requerido' });
  }

  try {
    const userResult = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const userId = userResult.rows[0].id;

    const followedUsers = await pool.query(`
      SELECT followee_id FROM follows WHERE follower_id = $1
    `, [userId]);

    const user_ids = followedUsers.rows.map(row => row.followee_id);

    if (user_ids.length === 0) {
      return res.json([]);
    }

    const placeholders = user_ids.map((_, i) => `$${i + 1}`).join(',');
    const posts = await pool.query(`
      SELECT p.id, p.content, p.created_at, u.email as author_email
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id IN (${placeholders})
      ORDER BY p.created_at DESC
    `, user_ids);

    res.json(posts.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Buscar posts por texto
exports.searchPosts = async (req, res) => {
  const { q } = req.query;
  try {
    const posts = await pool.query(`
      SELECT p.id, p.content, p.created_at, u.email as author_email
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.content ILIKE $1
      ORDER BY p.created_at DESC
    `, [`%${q}%`]);
    res.json(posts.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};