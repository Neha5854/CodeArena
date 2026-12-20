
import Problem from "../models/Problem.js";

// Get all published problems
export const getAllProblems = async (req, res) => {
  try {
    const { difficulty, tag, page = 1, limit = 10 } = req.query;

    const filter = {
      isPublished: true,
    };

    // Filter by difficulty
    if (difficulty) {
      filter.difficulty = difficulty;
    }

    // Filter by tag
    if (tag) {
      filter.tags = tag;
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));

    const problems = await Problem.find(filter)
      .select("title difficulty tags createdAt")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageSize)
      .limit(pageSize);

    const totalProblems = await Problem.countDocuments(filter);

    return res.status(200).json({
      success: true,
      totalProblems,
      currentPage,
      totalPages: Math.ceil(totalProblems / pageSize),
      problems,
    });

  } catch (error) {
    console.error("Get problems error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching problems",
    });
  }
};


// Get details of a single problem
export const getProblemById = async (req, res) => {
  try {
    const { id } = req.params;

    const problem = await Problem.findOne({
      _id: id,
      isPublished: true,
    }).select(
      "title description difficulty tags constraints examples starterCode timeLimit memoryLimit"
    );

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return res.status(200).json({
      success: true,
      problem,
    });

  } catch (error) {
    console.error("Get problem error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching problem",
    });
  }
};
