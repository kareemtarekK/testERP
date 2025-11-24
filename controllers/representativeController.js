const Representative = require("./../models/representativeModel");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/appError");
// create representative
exports.createRepresentative = catchAsync(async (req, res, next) => {
  const representative = await Representative.create(req.body);
  res.status(201).json({
    status: "success",
    data: {
      representative,
    },
  });
});
// get all representatives
exports.getAllRepresentatives = catchAsync(async (req, res, next) => {
  const representatives = await Representative.find();
  res.status(200).json({
    status: "success",
    results: representatives.length,
    data: {
      representatives,
    },
  });
});
// get a specific representative
exports.getRepresentative = catchAsync(async (req, res, next) => {
  const { representativeId } = req.params;
  if (!representativeId)
    return next(new AppError("provide a representative id", 400));
  const representative = await Representative.findById(representativeId);
  if (!representative)
    return next(new AppError("no representative found with that id", 404));
  res.status(200).json({
    status: "success",
    data: {
      representative,
    },
  });
});
// update represntative
exports.updateRepresentative = catchAsync(async (req, res, next) => {
  const { representativeId } = req.params;
  if (!representativeId)
    return next(new AppError("provide a representative id", 400));
  const updatedRepresentative = await Representative.findByIdAndUpdate(
    representativeId,
    req.body,
    {
      runValidators: true,
      new: true,
    }
  );
  res.status(200).json({
    status: "success",
    data: {
      updatedRepresentative,
    },
  });
});
// delete representative
exports.deleteRepresentative = catchAsync(async (req, res, next) => {
  const { representativeId } = req.params;
  if (!representativeId)
    return next(new AppError("provide a representative id", 400));
  await Representative.findByIdAndDelete(representativeId);
  res.status(204).json({
    status: "success",
    data: null,
  });
});
