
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
    title: "Second Largest Element",
    description: "Given an array of integers separated by spaces, find the second largest distinct element. Print -1 if it does not exist.",
    difficulty: "Easy",
    tags: ["Arrays"],
    constraints: ["1 <= array length <= 100000"],
    examples: [{ input: "10 5 8 20 20", output: "10", explanation: "20 is the largest and 10 is the second largest distinct value." }],
    testCases: [
      { input: "10 5 8 20 20", expectedOutput: "10", isHidden: false },
      { input: "5 5 5", expectedOutput: "-1", isHidden: true },
      { input: "-1 -5 -3", expectedOutput: "-3", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Remove Duplicates from Sorted Array",
    description: "Given a sorted array of integers separated by spaces, remove duplicates while preserving order. Print the resulting distinct elements separated by spaces.",
    difficulty: "Easy",
    tags: ["Arrays", "Two Pointers"],
    constraints: ["1 <= array length <= 100000", "The input array is sorted in ascending order."],
    examples: [{ input: "1 1 2 2 3", output: "1 2 3", explanation: "Only one occurrence of each value is retained." }],
    testCases: [
      { input: "1 1 2 2 3", expectedOutput: "1 2 3", isHidden: false },
      { input: "4 4 4 4", expectedOutput: "4", isHidden: true },
      { input: "1 2 3", expectedOutput: "1 2 3", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Missing Number",
    description: "An array contains distinct integers from 0 to n, with exactly one number missing. Given the array elements separated by spaces, find and print the missing number.",
    difficulty: "Easy",
    tags: ["Arrays", "Math"],
    constraints: ["1 <= array length <= 100000", "All values are distinct and between 0 and n."],
    examples: [{ input: "3 0 1", output: "2", explanation: "2 is the missing number from 0, 1, 2, 3." }],
    testCases: [
      { input: "3 0 1", expectedOutput: "2", isHidden: false },
      { input: "0 1", expectedOutput: "2", isHidden: true },
      { input: "9 6 4 2 3 5 7 0 1", expectedOutput: "8", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Majority Element",
    description: "Given an array of integers separated by spaces, find the element that appears more than n/2 times. A majority element is guaranteed to exist.",
    difficulty: "Easy",
    tags: ["Arrays", "HashMap"],
    constraints: ["1 <= array length <= 100000", "A majority element always exists."],
    examples: [{ input: "2 2 1 1 1 2 2", output: "2", explanation: "2 appears four times, more than half the array length." }],
    testCases: [
      { input: "2 2 1 1 1 2 2", expectedOutput: "2", isHidden: false },
      { input: "3 3 4 3", expectedOutput: "3", isHidden: true },
      { input: "7", expectedOutput: "7", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Best Time to Buy and Sell Stock",
    description: "Given daily stock prices separated by spaces, choose one day to buy and a later day to sell. Find the maximum possible profit. Print 0 if no profit is possible.",
    difficulty: "Easy",
    tags: ["Arrays", "Dynamic Programming"],
    constraints: ["1 <= number of prices <= 100000", "0 <= price <= 100000"],
    examples: [{ input: "7 1 5 3 6 4", output: "5", explanation: "Buy at 1 and sell at 6 for a profit of 5." }],
    testCases: [
      { input: "7 1 5 3 6 4", expectedOutput: "5", isHidden: false },
      { input: "7 6 4 3 1", expectedOutput: "0", isHidden: true },
      { input: "2 4 1", expectedOutput: "2", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Valid Parentheses",
    description: "Given a string containing only (, ), {, }, [ and ], determine whether the brackets are correctly matched and nested. Print true or false.",
    difficulty: "Easy",
    tags: ["Strings", "Stack"],
    constraints: ["1 <= string length <= 10000"],
    examples: [{ input: "{[()]}", output: "true", explanation: "Every opening bracket has a correctly matched closing bracket." }],
    testCases: [
      { input: "{[()]}", expectedOutput: "true", isHidden: false },
      { input: "([)]", expectedOutput: "false", isHidden: true },
      { input: "()", expectedOutput: "true", isHidden: true }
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

    console.log(`${problems.length} Easy problems added or updated successfully.`);
  } catch (error) {
    console.error("Error adding problems:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedProblems();
