
import mongoose from "mongoose";
import Problem from "../models/Problem.js";
import Submission from "../models/Submission.js";
import submissionQueue from "../queues/submissionQueue.js";
import executeCode from "../services/codeExecutionService.js";

// Run code using visible sample test cases only
export const runCode = async (req, res) => {
  try {
    const { problemId, code, language } = req.body || {};

    if (!problemId || !code || !language) {
      return res.status(400).json({
        success: false,
        message: "Problem ID, code and language are required.",
      });
    }

    if (!["javascript", "python", "java", "cpp"].includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported programming language.",
      });
    }

    if (!mongoose.isValidObjectId(problemId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem ID.",
      });
    }

    const problem = await Problem.findOne({
      _id: problemId,
      isPublished: true,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found.",
      });
    }

    const sampleTestCases = problem.testCases.filter(
      (testCase) => !testCase.isHidden
    );

    const result = await executeCode({
      code,
      language,
      testCases: sampleTestCases,
      timeLimit: problem.timeLimit,
      memoryLimit: problem.memoryLimit,
    });

    return res.status(200).json({
      success: true,
      message: "Code execution completed.",
      result,
    });
  } catch (error) {
    console.error("Run code error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while executing code.",
    });
  }
};

// Submit code using the existing queue
export const createSubmission = async (req, res) => {
  try {
    const { problemId, code, language } = req.body || {};

    if (!problemId || !code || !language) {
      return res.status(400).json({
        success: false,
        message: "Problem ID, code and language are required.",
      });
    }

    if (!["javascript", "python", "java", "cpp"].includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported programming language.",
      });
    }

    if (!mongoose.isValidObjectId(problemId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem ID.",
      });
    }

    const problem = await Problem.findOne({
      _id: problemId,
      isPublished: true,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found.",
      });
    }

    const submission = await Submission.create({
      userId: req.user._id,
      problemId,
      code,
      language,
      status: "Pending",
    });

    await submissionQueue.add("processSubmission", {
      submissionId: submission._id.toString(),
    });

    submission.status = "Queued";
    await submission.save();

    return res.status(201).json({
      success: true,
      message: "Submission created successfully.",
      submission,
    });
  } catch (error) {
    console.error("Create submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while creating submission.",
    });
  }
};

// Get a submission result
export const getSubmissionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid submission ID.",
      });
    }

    const submission = await Submission.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found.",
      });
    }

    return res.status(200).json({
      success: true,
      submission,
    });
  } catch (error) {
    console.error("Get submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching submission.",
    });
  }
};
