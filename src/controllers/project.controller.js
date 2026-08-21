const projectService = require('../services/project.service');
const catchAsync = require('../utils/catchAsync');
const ApiResponse = require('../utils/ApiResponse');

const getAll = catchAsync(async (req, res) => {
  const projects = await projectService.getAllForUser(req.user.id);
  return ApiResponse.ok(res, 'Proyectos obtenidos', projects);
});

const getById = catchAsync(async (req, res) => {
  const project = await projectService.getByIdWithTasks(req.params.id, req.user.id);
  return ApiResponse.ok(res, 'Proyecto obtenido', project);
});

const create = catchAsync(async (req, res) => {
  const project = await projectService.create(req.user.id, req.body);
  return ApiResponse.created(res, 'Proyecto creado', project);
});

const update = catchAsync(async (req, res) => {
  const project = await projectService.update(req.params.id, req.user.id, req.body);
  return ApiResponse.ok(res, 'Proyecto actualizado', project);
});

const remove = catchAsync(async (req, res) => {
  await projectService.remove(req.params.id, req.user.id);
  return ApiResponse.ok(res, 'Proyecto eliminado', null);
});

module.exports = { getAll, getById, create, update, remove };
