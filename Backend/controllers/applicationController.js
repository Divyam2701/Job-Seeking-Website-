import { catchAsyncErrors } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/error.js";
import { Application } from "../models/applicationSchema.js";
import cloudinary from "cloudinary";
import {Job} from "../models/jobSchema.js";  

export const employerGetAllApplications = catchAsyncErrors(
    async (req, res, next) => {
      const { role } = req.user;
      if (role === "Job Seeker") {
        return next(
          new ErrorHandler("Job Seeker not allowed to access this resource.", 400)
        );
      }
      const { _id } = req.user;
      const applications = await Application.find({ "employerID.user": _id });
      res.status(200).json({
        success: true,
        applications,
      });
    }
);

export const jobseekerGetAllApplications = catchAsyncErrors(
    async (req, res, next) => {
      const { role } = req.user;
      if (role === "Employer") {
        return next(
          new ErrorHandler("Employer not allowed to access this resource.", 400)
        );
      }
      const { _id } = req.user;
      const applications = await Application.find({ "applicantID.user": _id });
      res.status(200).json({
        success: true,
        applications,
      });
    }
);

export const jobseekerDeleteApplication = catchAsyncErrors(async function (req, res, next) {
    const { id } = req.params;
    await Application.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Application Deleted!",
    });
}
);

export const postApplication = catchAsyncErrors(async (req, res, next) => {
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Resume File Required!", 400));
  }

  // accept any format, cloudinary figures out the type (pdf/docx resumes
  // were being rejected)
  const { resume } = req.files;
  const cloudinaryResponse = await cloudinary.uploader.upload(
    resume.tempFilePath,
    { resource_type: "auto" }
  );

  const { jobId } = req.body;
  const jobDetails = await Job.findById(jobId);

  const application = await Application.create({
    ...req.body,
    applicantID: {
      user: req.user._id,
      role: "Job Seeker",
    },
    employerID: {
      user: jobDetails && jobDetails.postedBy,
      role: "Employer",
    },
    resume: {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url,
    },
  });
  res.status(200).json({
    success: true,
    message: "Application Submitted!",
    application,
  });
});
