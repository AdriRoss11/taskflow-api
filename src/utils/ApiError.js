/**
 * Error personalizado para la API. Permite lanzar errores con un código
 * HTTP específico desde cualquier capa (service, controller, etc.) y que
 * el middleware de errores los formatee de forma consistente.
 */
class ApiError extends Error {
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational; // true = error esperado (no un bug)
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = 'Solicitud inválida') {
    return new ApiError(400, message);
  }

  static unauthorized(message = 'No autorizado') {
    return new ApiError(401, message);
  }

  static forbidden(message = 'Acceso prohibido') {
    return new ApiError(403, message);
  }

  static notFound(message = 'Recurso no encontrado') {
    return new ApiError(404, message);
  }

  static conflict(message = 'Conflicto con el estado actual del recurso') {
    return new ApiError(409, message);
  }

  static internal(message = 'Error interno del servidor') {
    return new ApiError(500, message, false);
  }
}

module.exports = ApiError;
