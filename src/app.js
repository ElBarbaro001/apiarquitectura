require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const sequelize = require('./config/database');
require('./models/producto.model');
const productoRoutes = require('./routes/producto.routes');
const errorHandler = require('./middlewares/error.middleware');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/productos', productoRoutes);
const openapiPath = path.join(__dirname, 'docs', 'openapi.yaml');
const openapiDoc = YAML.load(openapiPath);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiDoc));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use(errorHandler);
async function init() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Conexión a MySQL OK y modelos sincronizados');
  } catch (err) {
    console.error('Error al conectar/sincronizar DB', err);
  }
}
init();
module.exports = app;