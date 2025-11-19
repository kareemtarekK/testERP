const JornalEntry = require("./../models/jornalEntryModel");
const AppError = require("./../utils/appError");
const catchAsync = require("./../utils/catchAsync");
exports.createJornalEntry = catchAsync(async (req, res, next) => {
  const jornalEntry = await JornalEntry.create(req.body);
  res.status(201).json({
    status: "success",
    data: {
      jornalEntry,
    },
  });
});
exports.getAllJornalEntries = catchAsync(async (req, res, next) => {
  const jornalEntries = await JornalEntry.find();
  res.status(200).json({
    status: "success",
    result: jornalEntries.length,
    data: {
      jornalEntries,
    },
  });
});
exports.updateJornalEntry = catchAsync(async (req, res, next) => {
  const { jornalEntryId } = req.params;
  if (!jornalEntryId)
    return next(new AppError("Please provide jornal entry id", 500));
  const updatedJornalEntry = await JornalEntry.findByIdAndUpdate(
    jornalEntryId,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );
  if (!updatedJornalEntry)
    return next(new AppError("No jornal entry with that id", 404));
  res.status(200).json({
    status: "success",
    data: {
      updatedJornalEntry,
    },
  });
});
exports.getJornalEntry = catchAsync(async (req, res, next) => {
  const { jornalEntryId } = req.params;
  if (!jornalEntryId)
    return next(new AppError("Please provide jornal entry id", 500));
  const jornalEntry = await JornalEntry.findById(jornalEntryId);
  res.status(200).json({
    status: "success",
    jornalEntry,
  });
});
exports.deleteJornalEntry = catchAsync(async (req, res, next) => {
  const { jornalEntryId } = req.params;
  if (!jornalEntryId)
    return next(new AppError("Please provide jornal entry id", 500));
  await JornalEntry.findByIdAndDelete(jornalEntryId);
  res.status(204).json({
    status: "success",
    data: null,
  });
});
exports.getAllJornalEntriesForAccount = catchAsync(async (req, res, next) => {
  const { accountId } = req.params;
  if (!accountId) return next(new AppError("provide account id", 400));
  let totalDebit = 0,
    totalCredit = 0;

  const jornalEntries = await JornalEntry.find();
  let allJornals = [];
  for (let jornal of jornalEntries) {
    const { lines } = jornal;
    for (let line of lines) {
      if (line.accountId == accountId) {
        totalDebit += line.debit;
        totalCredit += line.credit;
        allJornals.push(jornal);
      }
    }
  }
  res.status(200).json({
    status: "success",
    results: allJornals.length,
    data: {
      totalDebit,
      totalCredit,
      allJornals,
    },
  });
});
