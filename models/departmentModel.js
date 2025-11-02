const mongoose = require("mongoose");
const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "enter the name of department"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);
const Department = mongoose.model("Department", departmentSchema);
module.exports = Department;
