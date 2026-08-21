const ApiError = require('../utils/ApiError');

/**
 * Middleware genérico que valida req.body (o req.query si se indica)
 * contra un schema de Joi. Si falla, lanza un ApiError 400 con el
 * detalle de todos los campos inválidos.
 *
 * Uso: router.post('/ruta', validate(schema), controller)
 *      router.get('/ruta', validate(schema, 'query'), controller)
 */
const validate = (schema, source = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[source], {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((detail) => detail.message).join(', ');
    return next(ApiError.badRequest(message));
  }

  req[source] = value;
  next();
};

module.exports = validate;
