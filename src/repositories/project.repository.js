const { Project, Task } = require('../entities');

const findAllByUser = (userId) => {
  return Project.findAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
  });
};

/**
 * Obtiene un proyecto por id, incluyendo todas sus tareas (relación 1:N).
 * Se filtra por userId para asegurar que el proyecto pertenezca al usuario
 * autenticado (aislamiento de datos entre usuarios).
 */
const findByIdWithTasks = (id, userId) => {
  return Project.findOne({
    where: { id, user_id: userId },
    include: [
      {
        model: Task,
        as: 'tasks',
        attributes: ['id', 'title', 'description', 'completed'],
      },
    ],
  });
};

const findByIdAndUser = (id, userId) => {
  return Project.findOne({ where: { id, user_id: userId } });
};

const create = (projectData) => {
  return Project.create(projectData);
};

const update = async (project, updateData) => {
  return project.update(updateData);
};

const softDelete = async (project) => {
  // gracias a "paranoid: true" en el modelo, destroy() es un soft delete
  return project.destroy();
};

module.exports = {
  findAllByUser,
  findByIdWithTasks,
  findByIdAndUser,
  create,
  update,
  softDelete,
};
