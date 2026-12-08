import express from "express";
import { liveness, readiness } from "../controllers/healthController.js";

const router = express.Router();

router.get("/", liveness);
router.get("/ready", readiness);

export default router;
