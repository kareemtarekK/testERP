const JornalEntry = require("./../models/jornalEntryModel");
const Account = require("./../models/accountingModel");
const catchAsync = require("./../utils/catchAsync");
const SaleInvoice = require("./../models/saleInvoiceModel");
const PurchaseInvoice = require("./../models/purchaseInvoiceModel");
const InvoicePayment = require("./../models/purchaseInvoicePaymentModel");
const Payroll = require("./../models/payrollModel");
const SaleOrder = require("./../models/saleOrderModel");
const Product = require("./../models/productModel");
// get all statistics
exports.getAllStatistics = catchAsync(async (req, res, next) => {
  const bankAccount = await Account.findOne({ name: "cash/bank" });
  const expectedReceivable = await SaleInvoice.find({
    paymentStatus: "unpaid",
  });
  let totalPayable = 0;
  const invoices = await PurchaseInvoice.find();
  for (let invoice of invoices) {
    const payments = await InvoicePayment.find({ invoice: invoice._id });
    if (payments.length > 0) {
      const lastPayment = payments[payments.length - 1];
      totalPayable += lastPayment.remainingAmount;
    }
  }
  let totalSaleAmount = 0;
  const salesOrders = await SaleOrder.find();
  for (let saleOrder of salesOrders) {
    const { products } = saleOrder;
    for (let product of products) {
      totalSaleAmount += product.total;
    }
  }
  let totalProductsAmount = 0;
  const products = await Product.find();
  totalProductsAmount = products.reduce(
    (acc, current) => acc + current.price,
    0
  );
  const payrolls = await Payroll.find({ status: "unpaid" });
  totalPayable += payrolls.reduce((acc, current) => acc + current.total, 0);
  const allJornals = await JornalEntry.find().populate({
    path: "lines.accountId",
  });
  let revenue = [];
  let expenses = [];
  let bank = [];
  for (let jornal of allJornals) {
    const { lines } = jornal;
    for (let line of lines) {
      if (line?.accountId?.name === "sales-revenue") revenue.push(line);
      if (
        line?.accountId?.name === "purchases-expense" ||
        line?.accountId?.name === "shipping" ||
        line?.accountId?.name === "HR Salaries"
      )
        expenses.push(line);
      if (line?.accountId?.name === "cash/bank") bank.push(line);
    }
  }
  let totalRevenue,
    totalExpenses,
    profit,
    totalBank,
    accountReceivable,
    totalGrosProfit,
    netProfit = 0;
  totalRevenue = revenue.reduce((acc, current) => acc + current.credit, 0);
  totalExpenses = expenses.reduce((acc, current) => acc + current.debit, 0);
  profit = totalRevenue - totalExpenses;
  totalBank = bankAccount.amount + profit;
  netProfit = profit;
  totalGrosProfit = totalSaleAmount - totalProductsAmount;
  accountReceivable = expectedReceivable.reduce(
    (acc, current) => acc + current.totalPayment,
    0
  );

  res.status(200).json({
    status: "success",
    data: {
      totalRevenue,
      totalExpenses,
      profit,
      totalBank,
      accountReceivable,
      totalPayable,
      totalGrosProfit,
      netProfit,
    },
  });
});
