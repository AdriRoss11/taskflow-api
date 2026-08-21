const Joi = require('joi');

const create = Joi.object({
  name: Joi.string().min(2).max(255).required().messages({
    'any.required': 'El nombre del proyecto es requerido',
  }),
  description: Joi.string().min(1).required().messages({
    'any.required': 'La descripción del proyecto es requerida',
  }),
});

const update = Joi.object({
  name: Joi.string().min(2).max(255).required().messages({
    'any.required': 'El nombre del proyecto es requerido',
  }),
  description: Joi.string().min(1).required().messages({
    'any.required': 'La descripción del proyecto es requerida',
  }),
  status: Joi.string().max(50).optional(),
});

const idParam = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'El id debe ser un UUID válido',
  }),
});

module.exports = { create, update, idParam };
