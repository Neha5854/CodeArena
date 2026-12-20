
import Submission from "../models/Submission.js";
import Problem from "../models/Problem.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [
      totalSubmissions,
      acceptedSubmissions,
      totalProblems,
      recentSubmissions,
      solvedProblemIds
    ] = await Promise.all([
      Submission.countDocuments({ userId }),

      Submission.countDocuments({
        userId,
        status: "Accepted"
      }),

      Problem.countDocuments({ isPublished: true }),

      Submission.find({ userId })
        .sort({ createdAt: -1 })
        .limit(10)
        .populate("problemId", "title difficulty")
        .select("status language executionTime createdAt problemId"),

      Submission.distinct("problemId", {
        userId,
        status: "Accepted"
      })
    ]);

    const solvedProblems = solvedProblemIds.length;

    const acceptanceRate =
      totalSubmissions === 0
        ? 0
        : Math.round((acceptedSubmissions / totalSubmissions) * 100);

    res.status(200).json({
      success: true,
      data: {
        totalSubmissions,
        acceptedSubmissions,
        solvedProblems,
        totalProblems,
        acceptanceRate,
        recentSubmissions
      }
    });
  } catch (error) {
    console.error("Dashboard error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to load dashboard statistics."
    });
  }
};
