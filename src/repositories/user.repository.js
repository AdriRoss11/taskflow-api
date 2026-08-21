const { User } = require('../entities');

const findByEmail = (email) => {
  return User.findOne({ where: { email } });
};

const findById = (id) => {
  return User.findByPk(id);
};

const create = (userData) => {
  return User.create(userData);
};

module.exports = { findByEmail, findById, create };
