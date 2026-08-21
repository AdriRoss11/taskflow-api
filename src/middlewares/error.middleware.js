const ApiError = require('../utils/ApiError');
const logger = require('../config/logger');

/**
 * Convierte cualquier error (incluyendo errores nativos de Sequelize)
 * en un ApiError consistente, para que el errorHandler final siempre
 * trabaje con la misma forma de objeto.
 */
const errorConverter = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    // Errores de validación / restricciones de Sequelize
    if (error.name === 'SequelizeValidationError') {
      const message = error.errors.map((e) => e.message).join(', ');
      error = ApiError.badRequest(message);
    } else if (error.name === 'SequelizeUniqueConstraintError') {
      const message = error.errors.map((e) => e.message).join(', ');
      error = new ApiError(409, message || 'El recurso ya existe');
    } else if (error.name === 'SequelizeForeignKeyConstraintError') {
      error = ApiError.badRequest('Referencia inválida a un recurso relacionado');
    } else {
      const statusCode = error.statusCode || 500;
      const message = error.message || 'Error interno del servidor';
      error = new ApiError(statusCode, message, false);
    }
  }

  next(error);
};

/**
 * Formatea y envía la respuesta de error final al cliente.
 */
const errorHandler = (err, req, res, next) => {
  const { statusCode = 500, message, isOperational } = err;

  if (!isOperational) {
    logger.error(`${statusCode} - ${message}`, err.stack);
  } else {
    logger.warn(`${statusCode} - ${message}`);
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 && process.env.NODE_ENV === 'production'
      ? 'Error interno del servidor'
      : message,
    data: null,
  });
};

/**
 * Captura rutas no encontradas (404) antes de llegar al errorHandler.
 */
const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Ruta no encontrada: ${req.method} ${req.originalUrl}`));
};

module.exports = { errorConverter, errorHandler, notFoundHandler };
