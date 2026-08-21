const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { errorConverter, errorHandler, notFoundHandler } = require('./middlewares/error.middleware');
const logger = require('./config/logger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log simple de cada petición
app.use((req, res, next) => {
  logger.http(`${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Bienvenido a TaskFlow API',
    data: { docs: '/api/health' },
  });
});

app.use('/api', routes);

app.use(notFoundHandler);
app.use(errorConverter);
app.use(errorHandler);

module.exports = app;
