import express from "express";
import {
  deleteJob,
  getAllJobs,
  getMyJobs,
  getSingleJob,
  postJob,
  updateJob,
} from "../controllers/jobController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// REST style: /api/v2/jobs
router
  .route("/")
  .get(getAllJobs)
  .post(isAuthenticated, postJob);

router.get("/mine", isAuthenticated, getMyJobs);

router
  .route("/:id")
  .get(getSingleJob)
  .patch(isAuthenticated, updateJob)
  .delete(isAuthenticated, deleteJob);

export default router;
