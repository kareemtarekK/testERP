const mongoose = require("mongoose");
const Employee = require("./employeesModel");
const attendanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: [true, "employee should be provided"],
    },
    date: {
      type: Date,
      default: Date.now(),
    },
    checkIn: Date,
    checkOut: Date,
    totalHours: Number,
    overtime: Number,
    deduction: Number,
    status: {
      type: String,
      enum: {
        values: ["absent", "present", "checked-out"],
        message: "select a valid {VALUE} ",
        default: "absent",
      },
    },
  },
  { timestamps: true }
);
attendanceSchema.pre("save", async function (next) {
  if (this.checkIn && this.checkOut) {
    const diff = this.checkOut - this.checkIn;
    this.totalHours = diff / (1000 * 60 * 60);
    const employee = await Employee.findById(this.employee);
    const { start, end } = employee.shift;
    const fixedHours = (end - start) / (1000 * 60 * 60);
    if (this.totalHours - fixedHours > 0)
      this.overtime = this.totalHours - fixedHours;
    if (this.totalHours - fixedHours < 0)
      this.deduction = this.totalHours - fixedHours;
  }

  next();
});
const Attendance = mongoose.model("Attendance", attendanceSchema);
module.exports = Attendance;
