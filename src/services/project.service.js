const projectRepository = require('../repositories/project.repository');
const ApiError = require('../utils/ApiError');

const getAllForUser = (userId) => {
  return projectRepository.findAllByUser(userId);
};

const getByIdWithTasks = async (id, userId) => {
  const project = await projectRepository.findByIdWithTasks(id, userId);
  if (!project) {
    throw ApiError.notFound('Proyecto no encontrado');
  }
  return project;
};

const create = (userId, { name, description }) => {
  return projectRepository.create({
    name,
    description,
    status: 'active',
    user_id: userId,
  });
};

const update = async (id, userId, updateData) => {
  const project = await projectRepository.findByIdAndUser(id, userId);
  if (!project) {
    throw ApiError.notFound('Proyecto no encontrado');
  }
  return projectRepository.update(project, updateData);
};

const remove = async (id, userId) => {
  const project = await projectRepository.findByIdAndUser(id, userId);
  if (!project) {
    throw ApiError.notFound('Proyecto no encontrado');
  }
  await projectRepository.softDelete(project);
};

module.exports = { getAllForUser, getByIdWithTasks, create, update, remove };
