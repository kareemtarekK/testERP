const mongoose = require("mongoose");
const invoicePayment = new mongoose.Schema({
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier",
    required: true,
  },
  totalAmount: Number,
});
