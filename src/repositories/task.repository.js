const { Task } = require('../entities');

/**
 * Obtiene las tareas de un proyecto con paginación.
 *   offset = (page - 1) * limit
 *   totalPages = Math.ceil(totalItems / limit)
 */
const findByProjectPaginated = async (projectId, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { count, rows } = await Task.findAndCountAll({
    where: { project_id: projectId },
    limit,
    offset,
    order: [['created_at', 'DESC']],
  });

  return {
    items: rows,
    totalItems: count,
    totalPages: Math.ceil(count / limit),
  };
};

const findByIdAndProject = (id, projectId) => {
  return Task.findOne({ where: { id, project_id: projectId } });
};

const create = (taskData) => {
  return Task.create(taskData);
};

const update = (task, updateData) => {
  return task.update(updateData);
};

const remove = (task) => {
  return task.destroy();
};

module.exports = {
  findByProjectPaginated,
  findByIdAndProject,
  create,
  update,
  remove,
};
