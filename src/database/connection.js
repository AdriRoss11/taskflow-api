const sequelize = require('../config/database');
const logger = require('../config/logger');
// Importar entities/index.js asegura que las asociaciones se registren
// antes de sincronizar.
require('../entities');

const connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Conexión a la base de datos establecida correctamente.');

    // alter:true actualiza las tablas existentes para reflejar los modelos
    // sin borrar los datos. Ideal para este proyecto académico; en un
    // entorno productivo real se usarían migraciones (sequelize-cli).
    await sequelize.sync({ alter: true });
    logger.info('Modelos sincronizados con la base de datos.');
  } catch (error) {
    logger.error('No se pudo conectar a la base de datos:', error.message);
    throw error;
  }
};

module.exports = connectDatabase;
