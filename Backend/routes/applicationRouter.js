import express from "express";
import {
  employerGetAllApplications,
  jobseekerDeleteApplication,
  jobseekerGetAllApplications,
  postApplication,
} from "../controllers/applicationController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// REST style: /api/v2/applications
router.use(isAuthenticated);

router.post("/", postApplication);
router.get("/received", employerGetAllApplications);
router.get("/sent", jobseekerGetAllApplications);
router.delete("/:id", jobseekerDeleteApplication);

export default router;
