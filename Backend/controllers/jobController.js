import { asyncHandler } from "../utils/asyncHandler.js";
import { Job } from "../models/jobSchema.js";
import AppError, { badRequest, forbidden, notFound } from "../utils/AppError.js";


export const getAllJobs = asyncHandler(async (req, res, next) => {
  const jobs = await Job.find({ expired: false });
  res.status(200).json({
    success: true,
    jobs,
  });
});

export const postJob = asyncHandler(async (req,res,next) => {
    const{role} = req.user;
    if (role === "Job Seeker") {
        throw forbidden("Job Seeker is not allowed to access this resources!");
    }
    const {
        title,
        description,
        category,
        country,
        city,
        location,
        fixedSalary,
        salaryFrom,
        salaryTo,
      } = req.body;

    if (!title || !description || !category || !country || !city || !location) {
        throw forbidden("Please provide full job details.");
    }

    if ((!salaryFrom || !salaryTo) && !fixedSalary) {
        throw forbidden("Please either provide fixed salary or ranged salary.");
    }

    if (salaryFrom && salaryTo && fixedSalary) {
        throw forbidden("Cannot Enter Fixed and Ranged Salary together.");
    }

    const postedBy = req.user._id;
  const job = await Job.create({
    title,
    description,
    category,
    country,
    city,
    location,
    fixedSalary,
    salaryFrom,
    salaryTo,
    postedBy,
  });

  res.status(200).json({
    success: true,
    message: "Job Posted Successfully!",
    job,
  });
});

export const getMyJobs = asyncHandler(async (req, res, next) => {
  const { role } = req.user;
  if (role === "Job Seeker") {
    throw forbidden("Job Seeker not allowed to access this resource.");
  }
  const myJobs = await Job.find({ postedBy: req.user._id });
  res.status(200).json({
    success: true,
    myJobs,
  });
});

export const updateJob = asyncHandler(async (req, res, next) => {
  const { role } = req.user;
  if (role === "Job Seeker") {
    throw forbidden("Job Seeker not allowed to access this resource.");
  }
  const { id } = req.params;
  let job = await Job.findById(id);
  if (!job) {
    throw notFound("OOPS! Job not found.");
  }
  job = await Job.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });
  res.status(200).json({
    success: true,
    Job,
    message: "Job Updated!",
  });
});

export const deleteJob = asyncHandler(async (req, res, next) => {
  const { role } = req.user;
  if (role === "Job Seeker") {
    throw forbidden("Job Seeker not allowed to access this resource.");
  }
  const { id } = req.params;
  const job = await Job.findById(id);
  if (!job) {
    throw notFound("OOPS! Job not found.");
  }
  await job.deleteOne();
  res.status(200).json({
    success: true,
    message: "Job Deleted!",
  });
});

export const getSingleJob = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  try {
    const job = await Job.findById(id);
    if (!job) {
      throw notFound("Job not found.");
    }
    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    throw notFound(`Invalid ID / CastError`);
  }
});




