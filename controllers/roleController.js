const Role = require("./../models/roleModel");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/appError");
exports.createRole = catchAsync(async (req, res, next) => {
  const role = await Role.create(req.body);
  res.status(201).json({
    status: "success",
    data: {
      role,
    },
  });
});
exports.getAllRoles = catchAsync(async (req, res, next) => {
  const roles = await Role.find();
  res.status(200).json({
    status: "success",
    results: roles.length,
    data: {
      roles,
    },
  });
});
exports.getRole = catchAsync(async (req, res, next) => {
  const { roleId } = req.params;
  if (!roleId) return next(new AppError("provide role id", 500));
  const role = await Role.findById(roleId);
  if (!role) return next(new AppError("no role found with that id", 404));
  res.status(200).json({
    status: "success",
    data: {
      role,
    },
  });
});
exports.updateRole = catchAsync(async (req, res, next) => {
  const { roleId } = req.params;
  if (!roleId) return next(new AppError("provide role id", 500));
  const updatedRole = await Role.findByIdAndUpdate(roleId, req.body, {
    runValidators: true,
    new: true,
  });
  if (!updatedRole)
    return next(new AppError("no role found with that id", 404));
  res.status(200).json({
    status: "success",
    data: {
      updatedRole,
    },
  });
});
exports.deleteRole = catchAsync(async (req, res, next) => {
  const { roleId } = req.params;
  if (!roleId) return next(new AppError("provide role id", 500));
  await Role.findByIdAndDelete(roleId);
  res.status(204).json({
    status: "success",
    data: null,
  });
});
