const Department = require("./../models/departmentModel");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/appError");

//create department
exports.createDepartment = catchAsync(async (req, res, next) => {
  const department = await Department.create(req.body);
  res.status(201).json({
    status: "success",
    data: {
      department,
    },
  });
});
// get all departments
exports.getAllDepartments = catchAsync(async (req, res, next) => {
  const departments = await Department.find();
  res.status(200).json({
    status: "success",
    results: departments.length,
    data: {
      departments,
    },
  });
});
// get department
exports.getDepartment = catchAsync(async (req, res, next) => {
  const { departmentId } = req.params;
  if (!departmentId) return next(new AppError("provide department id", 500));
  const department = await Department.findById(departmentId);
  if (!department)
    return next(new AppError("no department found with that id", 404));
  res.status(200).json({
    status: "success",
    data: {
      department,
    },
  });
});
// update department
exports.updateDepartment = catchAsync(async (req, res, next) => {
  const { departmentId } = req.params;
  if (!departmentId) return next(new AppError("provide department id", 500));
  const updateDepartment = await Department.findByIdAndUpdate(
    departmentId,
    req.body,
    {
      runValidators: true,
      new: true,
    }
  );
  res.status(200).json({
    status: "success",
    data: {
      updateDepartment,
    },
  });
});
// delete department
exports.deleteDepartment = catchAsync(async (req, res, next) => {
  const { departmentId } = req.params;
  if (!departmentId) return next(new AppError("provide department id", 500));
  await Department.findByIdAndDelete(departmentId);
  res.status(204).json({
    status: "success",
    data: null,
  });
});
