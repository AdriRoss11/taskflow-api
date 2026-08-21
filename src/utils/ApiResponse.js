/**
 * Helper para estandarizar el formato de todas las respuestas exitosas
 * de la API: { success, message, data }
 */
class ApiResponse {
  static send(res, statusCode, message, data = null) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  static ok(res, message, data = null) {
    return this.send(res, 200, message, data);
  }

  static created(res, message, data = null) {
    return this.send(res, 201, message, data);
  }
}

module.exports = ApiResponse;
