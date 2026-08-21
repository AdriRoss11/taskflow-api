require('dotenv').config();
const app = require('./src/app');
const connectDatabase = require('./src/database/connection');
const logger = require('./src/config/logger');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      logger.info(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    logger.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
};

startServer();
