const mongoose = require("mongoose");
const validator = require("validator");
const representativeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      validate: [validator.isMobilePhone, "Enter valid phone"],
    },
    region: String,
  },
  { timestamps: true }
);
const Representative = mongoose.model("Representative", representativeSchema);
module.exports = Representative;
