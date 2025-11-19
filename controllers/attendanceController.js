const Employee = require("./../models/employeesModel");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/appError");
const Attendance = require("./../models/attendanceModel");
const Payroll = require("./../models/payrollModel");
const cron = require("node-cron");
exports.createDailyAttendance = () => {
  cron.schedule("0 9 * * 0-4", async () => {
    const employees = await Employee.find();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let employee of employees) {
      const existing = await Attendance.findOne({
        employee: employee._id,
        date: today,
      });
      if (!existing) {
        await Attendance.create({
          employee: employee._id,
          date: today,
          status: "absent",
        });
      }
    }
  });
};
exports.createMonthlyPayrolls = () => {
  cron.schedule("0 0 1 * *", async () => {
    const employees = await Employee.find();
    for (let employee of employees) {
      await Payroll.create({
        employee: employee._id,
        date: new Date(new Date().getFullYear(), new Date().getMonth(), 30),
        salary: employee.salary,
      });
    }
  });
};
exports.getDailyAttendance = catchAsync(async (req, res, next) => {
  const attendance = await Attendance.find({
    date: new Date().setHours(0, 0, 0, 0),
  }).populate("employee");
  res.status(200).json({
    status: "success",
    results: attendance.length,
    data: { attendance },
  });
});
// check in
exports.checkIn = catchAsync(async (req, res, next) => {
  const { attendanceId } = req.params;
  if (!attendanceId) return next(new AppError("provide attendance id", 500));
  const attendance = await Attendance.findById(attendanceId);
  if (!attendance)
    return next(new AppError("no attendance found with that id", 404));
  attendance.checkIn = new Date();
  attendance.status = "present";
  await attendance.save({ validateBeforeSave: false });
  res.status(200).json({
    status: "success",
    message: "employee is checked in successfully",
  });
});
// check out
exports.checkOut = catchAsync(async (req, res, next) => {
  const { attendanceId } = req.params;
  if (!attendanceId) return next(new AppError("provide attendance id", 500));
  const attendance = await Attendance.findById(attendanceId);
  if (!attendance)
    return next(new AppError("no attendance found with that id", 404));
  attendance.checkOut = new Date();
  attendance.status = "checked-out";
  await attendance.save({ validateBeforeSave: false });
  res.status(200).json({
    status: "success",
    message: "employee is checked out successfully",
  });
});
exports.getMonthlyAttendance = catchAsync(async (req, res, next) => {
  const month = new Date().getMonth();
  const year = new Date().getFullYear();
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 1);
  let finalAttendances = [];
  const employees = await Employee.find();
  for (let employee of employees) {
    const attendances = await Attendance.find({
      employee: employee._id,
      date: { $gte: start, $lt: end },
    }).select("date status");
    finalAttendances.push({ employee: employee.name, attendances });
  }
  res.status(200).json({
    status: "success",
    results: finalAttendances.length,
    data: {
      finalAttendances,
    },
  });
});
// get all attendance at a day
exports.getAllAttendancesAtDay = catchAsync(async (req, res, next) => {
  const { day } = req.params;
  if (!day) return next(new AppError("provide a day", 500));
  const targetDay = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    day
  );
  const startOfDay = new Date(targetDay);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(targetDay);
  endOfDay.setHours(23, 59, 59, 999);
  const attendances = await Attendance.find({
    date: { $gte: startOfDay, $lte: endOfDay },
  }).populate({
    path: "employee",
    select: "name",
  });
  res.status(200).json({
    status: "success",
    results: attendances.length,
    data: {
      attendances,
    },
  });
});
// get all attendances
exports.getAllAttendances = catchAsync(async (req, res, next) => {
  const attendances = await Attendance.find().populate({
    path: "employee",
    select: "name",
  });
  res.status(200).json({
    status: "success",
    results: attendances.length,
    data: {
      attendances,
    },
  });
});
