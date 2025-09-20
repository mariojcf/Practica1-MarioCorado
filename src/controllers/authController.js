const pool = require('../config/database');

exports.register = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length > 0) {
      return res.status(400).json({ error: 'El correo ya está registrado' });
    }

    // Opcional: Si quieres guardar contraseña (aunque no la uses)
    const hashedPassword = password; // O usa bcrypt si prefieres: await bcrypt.hash(password, 10);
    const newUser = await pool.query(
      'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
      [email, hashedPassword]
    );

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      user: newUser.rows[0]
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login ya no genera token, solo verifica que existe
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userResult = await pool.query('SELECT id, password_hash FROM users WHERE email = $1', [email]);
    const user = userResult.rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Opcional: Verificar contraseña
    // const isMatch = await bcrypt.compare(password, user.password_hash);
    // if (!isMatch) {
    //   return res.status(401).json({ error: 'Credenciales inválidas' });
    // }

    res.json({
      message: 'Login exitoso',
      user: { id: user.id, email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};