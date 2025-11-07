const express = require("express");
const attendanceRouter = express.Router();
const {
  getDailyAttendance,
  getAllAttendancesAtDay,
  getMonthlyAttendance,
  getAllAttendances,
  checkIn,
  checkOut,
} = require("./../controllers/attendanceController");
attendanceRouter.get("/", getAllAttendances);
attendanceRouter.get("/today", getDailyAttendance);
attendanceRouter.get("/day/:day", getAllAttendancesAtDay);
attendanceRouter.get("/month", getMonthlyAttendance);
attendanceRouter.patch("/:attendanceId/check-in", checkIn);
attendanceRouter.patch("/:attendanceId/check-out", checkOut);
module.exports = attendanceRouter;
