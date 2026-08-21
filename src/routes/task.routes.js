const { Router } = require('express');
const taskController = require('../controllers/task.controller');
const authenticate = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const taskValidator = require('../validators/task.validator');

const router = Router();

// Todas las rutas de tareas requieren autenticación
router.use(authenticate);

router.get(
  '/:projectId',
  validate(taskValidator.projectIdParam, 'params'),
  validate(taskValidator.pagination, 'query'),
  taskController.getAll
);

router.post(
  '/:projectId',
  validate(taskValidator.projectIdParam, 'params'),
  validate(taskValidator.create),
  taskController.create
);

router.patch(
  '/:projectId/complete',
  validate(taskValidator.projectIdParam, 'params'),
  validate(taskValidator.idInBody),
  taskController.complete
);

router.patch(
  '/:projectId',
  validate(taskValidator.projectIdParam, 'params'),
  validate(taskValidator.update),
  taskController.update
);

router.delete(
  '/:projectId',
  validate(taskValidator.projectIdParam, 'params'),
  validate(taskValidator.idInBody),
  taskController.remove
);

module.exports = router;
