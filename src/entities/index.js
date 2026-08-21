const User = require('./user.entity');
const Project = require('./project.entity');
const Task = require('./task.entity');

/**
 * Relaciones (según diagrama de la especificación):
 *   - User  1:N  Project   (un usuario tiene muchos proyectos)
 *   - Project N:1 User     (un proyecto pertenece a un usuario)
 *   - Project 1:N Task     (un proyecto tiene muchas tareas)
 *   - Task   N:1 Project   (una tarea pertenece a un proyecto)
 */

User.hasMany(Project, {
  foreignKey: 'user_id',
  as: 'projects',
  onDelete: 'CASCADE',
});
Project.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'owner',
});

Project.hasMany(Task, {
  foreignKey: 'project_id',
  as: 'tasks',
  onDelete: 'CASCADE',
});
Task.belongsTo(Project, {
  foreignKey: 'project_id',
  as: 'project',
});

module.exports = {
  User,
  Project,
  Task,
};
