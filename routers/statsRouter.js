const express = require("express");
const statsRouter = express.Router();
const { getAllStatistics } = require("./../controllers/statsController");
statsRouter.get("/", getAllStatistics);
module.exports = statsRouter;
