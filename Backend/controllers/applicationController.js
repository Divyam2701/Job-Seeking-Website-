import { asyncHandler } from "../utils/asyncHandler.js";
import AppError, { badRequest, forbidden, notFound } from "../utils/AppError.js";
import { Application } from "../models/applicationSchema.js";
import cloudinary from "cloudinary";
import {Job} from "../models/jobSchema.js";  

export const employerGetAllApplications = asyncHandler(
    async (req, res, next) => {
      const { role } = req.user;
      if (role === "Job Seeker") {
        throw forbidden("Job Seeker not allowed to access this resource.");
      }
      const { _id } = req.user;
      const applications = await Application.find({ "employerID.user": _id });
      res.status(200).json({
        success: true,
        applications,
      });
    }
);

export const jobseekerGetAllApplications = asyncHandler(
    async (req, res, next) => {
      const { role } = req.user;
      if (role === "Employer") {
        throw forbidden("Employer not allowed to access this resource.");
      }
      const { _id } = req.user;
      const applications = await Application.find({ "applicantID.user": _id });
      res.status(200).json({
        success: true,
        applications,
      });
    }
);

export const jobseekerDeleteApplication = asyncHandler(async function (req, res, next) {
    const { role } = req.user;
    if (role === "Employer") {
        throw forbidden("Employer not allowed to access this resource.");
    }
    const { id } = req.params;
    const application = await Application.findById(id);
    if (!application) {
        throw notFound("Application not found!");
    }
    await application.deleteOne();
    res.status(200).json({
        success: true,
        message: "Application Deleted!",
    });
}
);

export const postApplication = asyncHandler(async (req, res, next) => {
  const { role } = req.user;
  if (role === "Employer") {
    throw forbidden("Employer not allowed to access this resource.");
  }
  if (!req.files || Object.keys(req.files).length === 0) {
    throw forbidden("Resume File Required!");
  }

  const { resume } = req.files;
  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(resume.mimetype)) {
    throw forbidden("Invalid file type. Please upload a PNG file.");
  }
  const cloudinaryResponse = await cloudinary.uploader.upload(
    resume.tempFilePath
  );

  if (!cloudinaryResponse || cloudinaryResponse.error) {
    console.error(
      "Cloudinary Error:",
      cloudinaryResponse.error || "Unknown Cloudinary error"
    );
    throw new AppError("Failed to upload Resume to Cloudinary", 500);
  }
  const { name, email, coverLetter, phone, address, jobId } = req.body;
  const applicantID = {
    user: req.user._id,
    role: "Job Seeker",
  };
  if (!jobId) {
    throw notFound("Job not found!");
  }
  const jobDetails = await Job.findById(jobId);
  if (!jobDetails) {
    throw notFound("Job not found!");
  }

  const employerID = {
    user: jobDetails.postedBy,
    role: "Employer",
  };
  if (
    !name ||
    !email ||
    !coverLetter ||
    !phone ||
    !address ||
    !applicantID ||
    !employerID ||
    !resume
  ) {
    throw forbidden("Please fill all fields.");
  }
  const application = await Application.create({
    name,
    email,
    coverLetter,
    phone,
    address,
    applicantID,
    employerID,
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

  