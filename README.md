---

## Requisitos

- Node.js (v16+)
- npm
- PostgreSQL instalado y corriendo
- Base de datos creada (ej: `mi_api_db`)

## Instalación

1. Clonar el repositorio o crear carpeta del proyecto:

```bash
git clone https://github.com/tu-usuario/tu-proyecto.git
cd tu-proyecto
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear archivo `.env` en la raíz:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_DATABASE=mi_api_db
```


4. Iniciar el servidor:

```bash
npm start
```

Servidor corriendo en: `http://localhost:3000`

```

| Método | Ruta             | Descripción             |
|--------|------------------|-------------------------|
| GET    | /api/items       | Lista todos los items   |
| GET    | /api/items/:id   | Obtiene un item por ID  |
| POST   | /api/items       | Crea un nuevo item      |
| PUT    | /api/items/:id   | Actualiza un item       |
| DELETE | /api/items/:id   | Elimina un item         |

Ejemplo de cuerpo para POST/PUT:

json
{
  "nombre": "Producto 1",
  "descripcion": "Descripción del producto",
  "precio": 99.99
}
```

## Crear tabla en PostgreSQL

Conéctate a tu base de datos y ejecuta:

```sql
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Dependencias

- express
- pg
- dotenv
- cors (opcional)
- nodemon (solo desarrollo)

Instalar con:

```bash
npm install express pg dotenv cors
npm install --save-dev nodemon
```

## Scripts útiles

En `package.json`:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

✅ Listo para usar. Solo copia y pega este contenido en un archivo `README.md` en la raíz de tu proyecto.

¿Quieres que te genere también los archivos básicos (`server.js`, `connection.js`, etc.)? ¡Avísame y te los paso completos!
