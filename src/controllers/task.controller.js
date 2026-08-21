const taskService = require('../services/task.service');
const catchAsync = require('../utils/catchAsync');
const ApiResponse = require('../utils/ApiResponse');

const getAll = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;

  const result = await taskService.getPaginated(projectId, req.user.id, page, limit);
  return ApiResponse.ok(res, 'Tareas obtenidas', result);
});

const create = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const task = await taskService.create(projectId, req.user.id, req.body);
  return ApiResponse.created(res, 'Tarea creada', task);
});

const update = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const { id, ...updateData } = req.body;
  const task = await taskService.update(projectId, req.user.id, id, updateData);
  return ApiResponse.ok(res, 'Tarea actualizada', task);
});

const remove = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const { id } = req.body;
  await taskService.remove(projectId, req.user.id, id);
  return ApiResponse.ok(res, 'Tarea eliminada', null);
});

const complete = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const { id } = req.body;
  const task = await taskService.complete(projectId, req.user.id, id);
  return ApiResponse.ok(res, 'Tarea completada', task);
});

module.exports = { getAll, create, update, remove, complete };
