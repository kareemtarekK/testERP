const express = require("express");
const invoicePayment = express.Router();
const {
  createInvoicePayment,
  getAllPayedInstallments,
} = require("./../controllers/invoicePaymentController");
invoicePayment.post("/:invoiceId/pay", createInvoicePayment);
invoicePayment.get("/:invoiceId", getAllPayedInstallments);
module.exports = invoicePayment;
