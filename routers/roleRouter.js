const express = require("express");
const roleRouter = express.Router();
const {
  createRole,
  getAllRoles,
  getRole,
  updateRole,
  deleteRole,
} = require("./../controllers/roleController");
roleRouter.route("/").post(createRole).get(getAllRoles);
roleRouter.route("/:roleId").get(getRole).patch(updateRole).delete(deleteRole);
module.exports = roleRouter;
