import { Worker } from "bullmq";
import redisConnection from "../config/redis.js";
import Submission from "../models/Submission.js";
import Problem from "../models/Problem.js";
import executeCode from "../services/codeExecutionService.js";

const submissionWorker = new Worker(
  "submissionQueue",
  async (job) => {
    const { submissionId } = job.data;

    const submission = await Submission.findById(submissionId);

    if (!submission) {
      throw new Error("Submission not found.");
    }

    submission.status = "Running";
    await submission.save();

    try {
      const problem = await Problem.findById(submission.problemId);

      if (!problem) {
        throw new Error("Problem not found.");
      }

      const result = await executeCode({
        code: submission.code,
        language: submission.language,
        testCases: problem.testCases,
        timeLimit: problem.timeLimit,
        memoryLimit: problem.memoryLimit,
      });

      submission.status = result.status;
      submission.errorMessage = result.error || "";
      submission.executionTime = result.executionTime ?? null;
      submission.memoryUsed = result.memoryUsed ?? null;
      submission.testCasesPassed = result.testCasesPassed ?? 0;
      submission.totalTestCases = result.totalTestCases ?? 0;

      await submission.save();

      return result;
    } catch (error) {
      submission.status = "Internal Error";
      submission.errorMessage = error.message;
      await submission.save();

      throw error;
    }
  },
  {
    connection: redisConnection,
  }
);

submissionWorker.on("completed", (job, result) => {
  console.log(`Submission ${job.id} completed: ${result.status}`);
});

submissionWorker.on("failed", (job, error) => {
  console.error(`Submission ${job?.id} failed:`, error.message);
});

export default submissionWorker;