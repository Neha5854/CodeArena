
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Problem from "../models/Problem.js";

const starterCode = {
  javascript: "// Read input from stdin and print your answer.",
  python: "# Read input from stdin and print your answer.",
  java: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}",
  cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here\n    return 0;\n}"
};

const problems = [
  {
    title: "Trapping Rain Water",
    description: "Given non-negative integers representing the heights of bars in an elevation map, calculate how much rainwater can be trapped between the bars. Heights are provided as space-separated integers.",
    difficulty: "Hard",
    tags: ["Arrays", "Two Pointers", "Dynamic Programming"],
    constraints: ["1 <= number of bars <= 200000", "0 <= height <= 100000"],
    examples: [
      { input: "0 1 0 2 1 0 1 3 2 1 2 1", output: "6", explanation: "The elevation map can trap 6 units of water." }
    ],
    testCases: [
      { input: "0 1 0 2 1 0 1 3 2 1 2 1", expectedOutput: "6", isHidden: false },
      { input: "4 2 0 3 2 5", expectedOutput: "9", isHidden: true },
      { input: "1 2 3 4", expectedOutput: "0", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Edit Distance",
    description: "Given two strings on separate input lines, find the minimum number of operations required to convert the first string into the second. Allowed operations are insertion, deletion, and replacement of a character.",
    difficulty: "Hard",
    tags: ["Dynamic Programming", "Strings"],
    constraints: ["0 <= length of each string <= 500"],
    examples: [
      { input: "horse\nros", output: "3", explanation: "Three operations are required to convert horse into ros." }
    ],
    testCases: [
      { input: "horse\nros", expectedOutput: "3", isHidden: false },
      { input: "intention\nexecution", expectedOutput: "5", isHidden: true },
      { input: "abc\nabc", expectedOutput: "0", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Largest Rectangle in Histogram",
    description: "Given the heights of adjacent histogram bars as space-separated integers, find the largest rectangular area that can be formed. Print the maximum area.",
    difficulty: "Hard",
    tags: ["Arrays", "Stack", "Monotonic Stack"],
    constraints: ["1 <= number of bars <= 100000", "0 <= height <= 100000"],
    examples: [
      { input: "2 1 5 6 2 3", output: "10", explanation: "The largest rectangle has area 10." }
    ],
    testCases: [
      { input: "2 1 5 6 2 3", expectedOutput: "10", isHidden: false },
      { input: "2 4", expectedOutput: "4", isHidden: true },
      { input: "2 2 2 2", expectedOutput: "8", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Minimum Number of Jumps",
    description: "Given an array of non-negative integers representing the maximum distance you can jump forward from each position, find the minimum number of jumps required to reach the last index. Print -1 if the last index cannot be reached.",
    difficulty: "Hard",
    tags: ["Arrays", "Greedy", "Dynamic Programming"],
    constraints: ["1 <= array length <= 100000", "0 <= each element <= 100000"],
    examples: [
      { input: "2 3 1 1 4", output: "2", explanation: "Jump from index 0 to index 1, then to the last index." }
    ],
    testCases: [
      { input: "2 3 1 1 4", expectedOutput: "2", isHidden: false },
      { input: "3 2 1 0 4", expectedOutput: "-1", isHidden: true },
      { input: "0", expectedOutput: "0", isHidden: true }
    ],
    starterCode
  },
  {
    title: "N-Queens Count",
    description: "Given an integer n, count the number of distinct ways to place n queens on an n x n chessboard so that no two queens attack each other. Print the total number of valid arrangements.",
    difficulty: "Hard",
    tags: ["Backtracking", "Recursion"],
    constraints: ["1 <= n <= 14"],
    examples: [
      { input: "4", output: "2", explanation: "There are two valid arrangements for a 4 x 4 board." }
    ],
    testCases: [
      { input: "4", expectedOutput: "2", isHidden: false },
      { input: "1", expectedOutput: "1", isHidden: true },
      { input: "2", expectedOutput: "0", isHidden: true },
      { input: "8", expectedOutput: "92", isHidden: true }
    ],
    starterCode
  }
];

const seedProblems = async () => {
  try {
    await connectDB();

    for (const problem of problems) {
      await Problem.updateOne(
        { title: problem.title },
        { $set: { ...problem, isPublished: true } },
        { upsert: true }
      );
    }

    console.log(`${problems.length} Hard problems added or updated successfully.`);
  } catch (error) {
    console.error("Error adding Hard problems:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedProblems();
