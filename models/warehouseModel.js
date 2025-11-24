const mongoose = require("mongoose");
const warehouseSchema = new mongoose.Schema(
  {
    representativeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Representative",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: String,
    capacity: Number,
    goods: [
      {
        stock: {
          stockId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Stock",
          },
          quantity: Number,
          status: {
            enum: {
              values: ["unsolid", "solid"],
              message: "{VALUE} is not supportted",
            },
            default: "unsolid",
          },
        },
      },
    ],
  },
  { timestamps: true }
);
const Warehouse = mongoose.model("Warehouse", warehouseSchema);
module.exports = Warehouse;
