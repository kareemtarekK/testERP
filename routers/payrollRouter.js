const express = require("express");
const payrollRouter = express.Router();
const {
  getAllPayrolls,
  updatePayroll,
  payPayroll,
} = require("./../controllers/payrollController");
payrollRouter.get("/", getAllPayrolls);
payrollRouter.patch("/:payrollId", updatePayroll);
payrollRouter.patch("/:payrollId/pay", payPayroll);
module.exports = payrollRouter;
