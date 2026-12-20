import express from "express";
import {
  createSubmission,
  getSubmissionById,
  runCode,
} from "../controllers/submissionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/run", protect, runCode);
router.post("/", protect, createSubmission);
router.get("/:id", protect, getSubmissionById);

export default router;