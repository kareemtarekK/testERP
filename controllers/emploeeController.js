const Employee = require("./../models/employeesModel");
const Payroll = require("./../models/payrollModel");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/appError");
// create employee
exports.createEmployee = catchAsync(async (req, res, next) => {
  // req.body.avatar = req.file.path;
  const employee = await Employee.create(req.body);
  // await Payroll.create({
  //   employee: employee._id,
  //   date: new Date(new Date().getFullYear(), new Date().getMonth(), 30),
  //   salary: employee.salary,
  // });
  res.status(201).json({
    status: "success",
    data: {
      employee,
    },
  });
});
// get all employees
exports.getAllEmployees = catchAsync(async (req, res, next) => {
  const employees = await Employee.find();
  res.status(200).json({
    status: "success",
    results: employees.length,
    data: {
      employees,
    },
  });
});
// get a specific employee
exports.getAnEmployee = catchAsync(async (req, res, next) => {
  const { employeeId } = req.params;
  if (!employeeId) return next(new AppError("provide an employee id", 500));
  const employee = await Employee.findById(employeeId);
  if (!employee)
    return next(new AppError("no employee found with that id", 404));
  res.status(200).json({
    status: "success",
    data: {
      employee,
    },
  });
});
// update an employee
exports.updateEmployee = catchAsync(async (req, res, next) => {
  const { employeeId } = req.params;
  if (!employeeId) return next(new AppError("provide an employee id", 500));
  const updatedEmployee = await Employee.findByIdAndUpdate(
    employeeId,
    req.body,
    { runValidators: true, new: true }
  );
  res.status(200).json({
    status: "success",
    data: {
      updatedEmployee,
    },
  });
});
// delete  an employee
exports.deleteEmployee = catchAsync(async (req, res, next) => {
  const { employeeId } = req.params;
  if (!employeeId) return next(new AppError("provide an employee id", 500));
  await Employee.findByIdAndDelete(employeeId);
  res.status(204).json({
    status: "success",
    data: null,
  });
});
