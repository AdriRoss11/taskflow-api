const { Router } = require('express');
const projectController = require('../controllers/project.controller');
const authenticate = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const projectValidator = require('../validators/project.validator');

const router = Router();

// Todas las rutas de proyectos requieren autenticación
router.use(authenticate);

router.get('/', projectController.getAll);
router.post('/', validate(projectValidator.create), projectController.create);
router.get(
  '/:id',
  validate(projectValidator.idParam, 'params'),
  projectController.getById
);
router.put(
  '/:id',
  validate(projectValidator.idParam, 'params'),
  validate(projectValidator.update),
  projectController.update
);
router.delete(
  '/:id',
  validate(projectValidator.idParam, 'params'),
  projectController.remove
);

module.exports = router;
