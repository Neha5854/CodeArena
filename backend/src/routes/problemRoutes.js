
import express from "express";

import {
  getAllProblems,
  getProblemById,
} from "../controllers/problemController.js";

const router = express.Router();

// Get all published problems
router.get("/", getAllProblems);

// Get one problem by ID
router.get("/:id", getProblemById);

export default router;
