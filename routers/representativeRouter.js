const express = require("express");
const representativeRouter = express.Router();
const {
  createRepresentative,
  getAllRepresentatives,
  getRepresentative,
  updateRepresentative,
  deleteRepresentative,
} = require("./../controllers/representativeController");
representativeRouter
  .route("/")
  .get(getAllRepresentatives)
  .post(createRepresentative);
representativeRouter
  .route("/:representativeId")
  .get(getRepresentative)
  .patch(updateRepresentative)
  .delete(deleteRepresentative);
module.exports = representativeRouter;
