const express = require("express");
const payrollRouter = express.Router();
const {
  getAllPayrolls,
  updatePayroll,
} = require("./../controllers/payrollController");
payrollRouter.get("/", getAllPayrolls);
payrollRouter.patch("/:payrollId", updatePayroll);
module.exports = payrollRouter;
