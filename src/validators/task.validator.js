const Joi = require('joi');

const create = Joi.object({
  title: Joi.string().min(1).max(255).required().messages({
    'any.required': 'El título de la tarea es requerido',
  }),
  description: Joi.string().allow('', null).optional(),
});

const update = Joi.object({
  id: Joi.string().uuid().required().messages({
    'any.required': 'El id de la tarea es requerido',
    'string.guid': 'El id debe ser un UUID válido',
  }),
  title: Joi.string().min(1).max(255).optional(),
  description: Joi.string().allow('', null).optional(),
});

const idInBody = Joi.object({
  id: Joi.string().uuid().required().messages({
    'any.required': 'El id de la tarea es requerido',
    'string.guid': 'El id debe ser un UUID válido',
  }),
});

const projectIdParam = Joi.object({
  projectId: Joi.string().uuid().required().messages({
    'string.guid': 'El projectId debe ser un UUID válido',
  }),
});

const pagination = Joi.object({
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
});

module.exports = { create, update, idInBody, projectIdParam, pagination };
