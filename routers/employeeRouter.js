const express = require("express");
const employeeRouter = express.Router();
const upload = require("./../services/upload");
const {
  createEmployee,
  getAllEmployees,
  getAnEmployee,
  updateEmployee,
  deleteEmployee,
} = require("./../controllers/emploeeController");
employeeRouter
  .route("/")
  .get(getAllEmployees)
  .post(upload.single("avatar"), createEmployee);
employeeRouter
  .route("/:employeeId")
  .get(getAnEmployee)
  .patch(updateEmployee)
  .delete(deleteEmployee);
module.exports = employeeRouter;
