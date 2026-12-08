import { catchAsyncErrors } from "../middlewares/catchAsyncError.js";
import { Job } from "../models/jobSchema.js";
import ErrorHandler from "../middlewares/error.js";

// filters come straight from the query string so the frontend can do
// ?category=IT&country=India etc without us adding a param every time
export const getAllJobs = catchAsyncErrors(async (req, res, next) => {
  const filter = { expired: false, ...req.query };
  const jobs = await Job.find(filter);
  res.status(200).json({
    success: true,
    jobs,
  });
});

export const postJob = catchAsyncErrors(async (req, res, next) => {
  // validation is handled by the schema, no need to duplicate it here
  const job = await Job.create({
    ...req.body,
    postedBy: req.user._id,
  });

  res.status(200).json({
    success: true,
    message: "Job Posted Successfully!",
    job,
  });
});

export const getMyJobs = catchAsyncErrors(async (req, res, next) => {
  const myJobs = await Job.find({ postedBy: req.user._id });
  res.status(200).json({
    success: true,
    myJobs,
  });
});

export const updateJob = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const job = await Job.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: false,
    upsert: true,
  });
  res.status(200).json({
    success: true,
    job,
    message: "Job Updated!",
  });
});

export const deleteJob = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  await Job.deleteOne({ _id: id });
  res.status(200).json({
    success: true,
    message: "Job Deleted!",
  });
});

export const getSingleJob = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const job = await Job.findById(id);
  res.status(200).json({
    success: true,
    job,
  });
});
