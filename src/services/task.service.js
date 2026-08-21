const taskRepository = require('../repositories/task.repository');
const projectRepository = require('../repositories/project.repository');
const ApiError = require('../utils/ApiError');

/**
 * Verifica que el proyecto exista y pertenezca al usuario autenticado.
 * Se reutiliza en todas las operaciones de tareas, ya que todas cuelgan
 * de un projectId en la URL.
 */
const ensureProjectOwnership = async (projectId, userId) => {
  const project = await projectRepository.findByIdAndUser(projectId, userId);
  if (!project) {
    throw ApiError.notFound('Proyecto no encontrado');
  }
  return project;
};

const getPaginated = async (projectId, userId, page, limit) => {
  await ensureProjectOwnership(projectId, userId);
  const result = await taskRepository.findByProjectPaginated(projectId, page, limit);

  return {
    items: result.items,
    pagination: {
      page,
      limit,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
    },
  };
};

const create = async (projectId, userId, { title, description }) => {
  await ensureProjectOwnership(projectId, userId);
  return taskRepository.create({ title, description, project_id: projectId });
};

const update = async (projectId, userId, taskId, updateData) => {
  await ensureProjectOwnership(projectId, userId);
  const task = await taskRepository.findByIdAndProject(taskId, projectId);
  if (!task) {
    throw ApiError.notFound('Tarea no encontrada');
  }
  return taskRepository.update(task, updateData);
};

const remove = async (projectId, userId, taskId) => {
  await ensureProjectOwnership(projectId, userId);
  const task = await taskRepository.findByIdAndProject(taskId, projectId);
  if (!task) {
    throw ApiError.notFound('Tarea no encontrada');
  }
  await taskRepository.remove(task);
};

const complete = async (projectId, userId, taskId) => {
  await ensureProjectOwnership(projectId, userId);
  const task = await taskRepository.findByIdAndProject(taskId, projectId);
  if (!task) {
    throw ApiError.notFound('Tarea no encontrada');
  }
  return taskRepository.update(task, { completed: true });
};

module.exports = { getPaginated, create, update, remove, complete };
