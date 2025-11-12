const mongoose = require("mongoose");
const validator = require("validator");
const { validate } = require("./productModel");
const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "enter your name"],
      trim: true,
      minLength: 5,
      maxLength: 50,
    },
    jobTitle: {
      type: String,
      required: [true, "enter your job title here"],
      trim: true,
    },
    nationalId: {
      type: String,
      required: [true, "enter your national id"],
      unique: true,
      trim: true,
      minLength: 16,
      maxLength: 25,
    },
    avatar: String,
    address: String,
    birthDate: {
      type: Date,
      required: [true, "enter your birth date"],
    },
    email: {
      type: String,
      required: [true, "enter your email"],
      validate: [validator.isEmail, "enter a valid email"],
      unique: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "enter your phone"],
      validate: [validator.isMobilePhone, "enter a valid phone number"],
      unique: true,
      trim: true,
    },
    alternativePhone: {
      type: String,
      validate: [validator.isMobilePhone, "enter a valid phone number"],
      unique: true,
      trim: true,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: [true, "select your department"],
    },
    workLocation: {
      type: String,
      required: [true, "select your work location"],
    },
    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: [true, "select your role"],
    },
    experienceLevel: {
      type: String,
      required: [true, "select your experience level"],
    },
    employmentType: {
      type: String,
      enum: {
        values: [
          "full-time",
          "part-time",
          "contractor",
          "intern",
          "temporary",
          "casual",
          "freelancer",
          "probation",
        ],
        message: "A {VALUE} is not valid, select a valid one",
      },
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: [true, "select your manager"],
    },
    salary: Number,
    employmentDate: {
      type: Date,
      required: [true, "enter your employment date"],
    },
    shift: {
      start: Date,
      end: Date,
    },
    bonus: {
      type: Number,
      dafault: 0,
    },
  },
  { timestamps: true }
);
const Employee = mongoose.model("Employee", employeeSchema);
module.exports = Employee;
