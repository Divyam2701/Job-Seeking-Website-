import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    fullName: {
      type: String,
      required: [true, "Please enter your Name!"],
    },
    email: {
      type: String,
      required: [true, "Please enter your Email!"],
      lowercase: true,
    },
    coverLetter: {
      type: String,
      required: [true, "Please provide a cover letter!"],
    },
    phoneNumber: {
      type: String,
      required: [true, "Please enter your Phone Number!"],
    },
    address: {
      type: String,
      required: [true, "Please enter your Address!"],
    },
    resume: {
      public_id: {
        type: String, 
        required: true,
      },
      url: {
        type: String, 
        required: true,
      },
    },
    applicantID: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
      },
      role: {
        type: String,
        enum: ["seeker"],
        required: true,
      },
    },
    employerID: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
      },
      role: {
        type: String,
        enum: ["employer"],
        required: true,
      },
    },
  }, { timestamps: true });
  
export const Application = mongoose.model("Application", applicationSchema);
  
