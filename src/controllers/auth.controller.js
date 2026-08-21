const authService = require('../services/auth.service');
const catchAsync = require('../utils/catchAsync');
const ApiResponse = require('../utils/ApiResponse');

const register = catchAsync(async (req, res) => {
  const user = await authService.register(req.body);
  return ApiResponse.created(res, 'Usuario registrado', user);
});

const login = catchAsync(async (req, res) => {
  const result = await authService.login(req.body);
  return ApiResponse.ok(res, 'Login exitoso', result);
});

module.exports = { register, login };
