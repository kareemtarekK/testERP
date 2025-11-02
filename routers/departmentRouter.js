const express = require("express");
const departmentRouter = express.Router();
const {
  createDepartment,
  getAllDepartments,
  getDepartment,
  updateDepartment,
  deleteDepartment,
} = require("./../controllers/departmentController");
departmentRouter.route("/").post(createDepartment).get(getAllDepartments);
departmentRouter
  .route("/:departmentId")
  .get(getDepartment)
  .patch(updateDepartment)
  .delete(deleteDepartment);
module.exports = departmentRouter;
