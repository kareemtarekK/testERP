const express = require("express");
const employeeRouter = express.Router();
const {
  createEmployee,
  getAllEmployees,
  getAnEmployee,
  updateEmployee,
  deleteEmployee,
} = require("./../controllers/emploeeController");
employeeRouter.route("/").get(getAllEmployees).post(createEmployee);
employeeRouter
  .route("/:employeeId")
  .get(getAnEmployee)
  .patch(updateEmployee)
  .delete(deleteEmployee);
module.exports = employeeRouter;
