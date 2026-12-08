import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    name: {
      type: String,
      required: [true, "Please enter your Name!"],
    },
    email: {
      type: String,
      required: [true, "Please enter your Email!"],
    },
    coverLetter: {
      type: String,
      required: [true, "Please provide a cover letter!"],
    },
    phone: {
      type: Number,
      required: [true, "Please enter your Phone Number!"],
    },
    address: {
      type: String,
      required: [true, "Please enter your Address!"],
    },
    resume: {
      public_id: String,
      url: String,
    },
    applicantID: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      role: {
        type: String,
        enum: ["Job Seeker"],
        required: true,
      },
    },
    employerID: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      role: {
        type: String,
        enum: ["Employer"],
        required: true,
      },
    },
  });
  
export const Application = mongoose.model("Application", applicationSchema);
  
