/**
 * Logger simple basado en console, con niveles y timestamp.
 * Suficiente para el alcance de este proyecto; en un entorno productivo
 * más grande se recomendaría winston o pino.
 */
const timestamp = () => new Date().toISOString();

const logger = {
  info: (message, meta = '') => {
    console.log(`[INFO] ${timestamp()} - ${message}`, meta);
  },
  warn: (message, meta = '') => {
    console.warn(`[WARN] ${timestamp()} - ${message}`, meta);
  },
  error: (message, meta = '') => {
    console.error(`[ERROR] ${timestamp()} - ${message}`, meta);
  },
  http: (message) => {
    console.log(`[HTTP] ${timestamp()} - ${message}`);
  },
};

module.exports = logger;
