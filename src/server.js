const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

// 🔹 Importar Swagger UI y YAML
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

dotenv.config();

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// 🔹 Cargar y servir documentación Swagger
const swaggerDocument = YAML.load('./docs/openapi.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Ruta raíz (HTML amigable)
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>API Blog Social</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; background-color: #f7f9fc; }
        h1 { color: #2c3e50; }
        .info { background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        a { color: #3498db; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>🚀 API Blog Social - Practica No. 1</h1>
      <div class="info">
        <p>✅ API lista y funcionando.</p>
        <p>📌 Usa herramientas como <strong>Postman</strong> o <strong>curl</strong> para probar los endpoints.</p>
        <p>📚 Endpoints principales:</p>
        <ul>
          <li><strong>POST</strong> <code>/api/auth/register</code> - Registrar usuario</li>
          <li><strong>POST</strong> <code>/api/auth/login</code> - Iniciar sesión</li>
          <li><strong>GET</strong> <code>/api/posts/latest</code> - Últimos 10 mensajes</li>
          <li><strong>POST</strong> <code>/api/posts</code> - Crear mensaje (envía email en el body)</li>
        </ul>
        <p>📖 Documentación completa en: <a href="/api-docs">/api-docs</a></p>
      </div>
    </body>
    </html>
  `);
});

// Rutas (solo las 4 rutas principales, sin ptRoutes ni basura)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/follow', require('./routes/followRoutes'));

// Middleware para rutas no encontradas - ¡DEBE IR DESPUÉS DE TODAS LAS RUTAS!
app.use((req, res, next) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📘 Documentación API en http://localhost:${PORT}/api-docs`);
});