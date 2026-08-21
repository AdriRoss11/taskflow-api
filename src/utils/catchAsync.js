/**
 * Envuelve funciones async de los controllers para capturar automáticamente
 * cualquier error y pasarlo a next(), sin necesidad de try/catch en cada una.
 */
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = catchAsync;
