
# API Productos (Express + Sequelize + MySQL)

Backend RESTful con operaciones CRUD para la entidad **Producto**. Pensado para la actividad de la Unidad 2: Arquitectura de Aplicaciones Web.

## 🚀 Tecnologías
- Node.js + Express
- Sequelize (ORM)
- MySQL (Base de datos)
- Swagger UI (documentación)
- Postman (colección de pruebas incluida)

## 📦 Instalación

1. **Clona** el repositorio o copia esta carpeta `api-productos`.
2. Crea tu archivo `.env` basado en `.env.example`:

```env
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=productos_db
```

3. **Instala dependencias**:

```bash
npm install
```

4. **Arranca en desarrollo** (con nodemon):

```bash
npm run dev
```

> La API quedará disponible en `http://localhost:3000` y la documentación Swagger en `http://localhost:3000/api/docs`.

## 🗃️ Modelado
Entidad `Producto` con los campos:
- `id` (int, autoincremental, PK)
- `nombre` (string, requerido)
- `descripcion` (string, opcional)
- `precio` (decimal, requerido, > 0)

> Sequelize crea y sincroniza automáticamente la tabla `productos`.

## 🔀 Endpoints

- `GET /api/productos` — Listar
- `GET /api/productos/:id` — Obtener por ID
- `POST /api/productos` — Crear
- `PUT /api/productos/:id` — Actualizar
- `DELETE /api/productos/:id` — Eliminar

### Ejemplos cURL
```bash
# Listar
curl http://localhost:3000/api/productos

# Crear
curl -X POST http://localhost:3000/api/productos   -H "Content-Type: application/json"   -d '{"nombre":"Mouse", "descripcion":"Óptico", "precio": 35.99}'

# Actualizar
curl -X PUT http://localhost:3000/api/productos/1   -H "Content-Type: application/json"   -d '{"nombre":"Mouse Gamer", "descripcion":"RGB", "precio": 49.99}'

# Eliminar
curl -X DELETE http://localhost:3000/api/productos/1
```

## 🧪 Pruebas con Postman
Importa `docs/Postman_Productos.postman_collection.json` en Postman y ejecuta las solicitudes.

## 🔐 Manejo de errores y validaciones
- Validación de entrada con **express-validator**.
- Middleware centralizado para **errores**.

## 🐳 (Opcional) Docker Compose para MySQL
Si prefieres levantar una base MySQL rápida:

```yaml
db:
  image: mysql:8.0
  environment:
    MYSQL_ROOT_PASSWORD: tu_password
    MYSQL_DATABASE: productos_db
  ports:
    - "3306:3306"
  volumes:
    - mysql_data:/var/lib/mysql
volumes:
  mysql_data:
```

> Asegúrate de que `.env` apunte al host y puerto correctos.

## 📹 Sugerencias para tu video de entrega
1. Explica la **arquitectura y estructura** de carpetas.
2. Muestra la **configuración del .env** y el arranque.
3. Demuestra los **5 endpoints CRUD** en Postman/Swagger.
4. Explica el **manejo de errores**.
5. **Sube a GitHub**:
   ```bash
   git init
   git add .
   git commit -m "API Productos: CRUD con Express + Sequelize"
   git branch -M main
   git remote add origin https://github.com/tu_usuario/api-productos.git
   git push -u origin main
   ```

## 📄 Licencia
Uso académico.
