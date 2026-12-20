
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
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string, find the length of the longest substring that contains no repeated characters. Print the length.",
    difficulty: "Medium",
    tags: ["Strings", "Sliding Window", "HashSet"],
    constraints: ["0 <= string length <= 50000"],
    examples: [{ input: "abcabcbb", output: "3", explanation: "The longest substring without repeating characters is abc." }],
    testCases: [
      { input: "abcabcbb", expectedOutput: "3", isHidden: false },
      { input: "bbbbb", expectedOutput: "1", isHidden: true },
      { input: "pwwkew", expectedOutput: "3", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Subarray Sum Equals K",
    description: "Given an array of integers followed by an integer k as the final input value, count the number of continuous subarrays whose sum equals k.",
    difficulty: "Medium",
    tags: ["Arrays", "HashMap", "Prefix Sum"],
    constraints: ["1 <= array length <= 20000"],
    examples: [{ input: "1 1 1 2", output: "3", explanation: "There are three subarrays with sum 2." }],
    testCases: [
      { input: "1 1 1 2", expectedOutput: "3", isHidden: false },
      { input: "1 2 3 3", expectedOutput: "2", isHidden: true },
      { input: "1 -1 0 0", expectedOutput: "4", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Product of Array Except Self",
    description: "Given an array of integers separated by spaces, return an array where each element is the product of all the other elements. Do not use division. Print the resulting values separated by spaces.",
    difficulty: "Medium",
    tags: ["Arrays", "Prefix Sum"],
    constraints: ["2 <= array length <= 100000"],
    examples: [{ input: "1 2 3 4", output: "24 12 8 6", explanation: "Each position contains the product of all other elements." }],
    testCases: [
      { input: "1 2 3 4", expectedOutput: "24 12 8 6", isHidden: false },
      { input: "-1 1 0 -3 3", expectedOutput: "0 0 9 0 0", isHidden: true },
      { input: "2 3", expectedOutput: "3 2", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Container With Most Water",
    description: "Given heights of vertical lines separated by spaces, find the maximum amount of water a container can hold. Print the maximum area.",
    difficulty: "Medium",
    tags: ["Arrays", "Two Pointers"],
    constraints: ["2 <= number of heights <= 100000", "0 <= height <= 10000"],
    examples: [{ input: "1 8 6 2 5 4 8 3 7", output: "49", explanation: "The lines with heights 8 and 7 give the maximum area." }],
    testCases: [
      { input: "1 8 6 2 5 4 8 3 7", expectedOutput: "49", isHidden: false },
      { input: "1 1", expectedOutput: "1", isHidden: true },
      { input: "4 3 2 1 4", expectedOutput: "16", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Search in Rotated Sorted Array",
    description: "Given a rotated sorted array of distinct integers followed by a target as the final input value, find the target's zero-based index. Print -1 if it is not found.",
    difficulty: "Medium",
    tags: ["Arrays", "Binary Search"],
    constraints: ["1 <= array length <= 50000", "All array elements are distinct."],
    examples: [{ input: "4 5 6 7 0 1 2 0", output: "4", explanation: "The target 0 is at index 4." }],
    testCases: [
      { input: "4 5 6 7 0 1 2 0", expectedOutput: "4", isHidden: false },
      { input: "4 5 6 7 0 1 2 3", expectedOutput: "-1", isHidden: true },
      { input: "1 3 5 7 3", expectedOutput: "1", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Kth Largest Element",
    description: "Given an array of integers followed by an integer k as the final input value, find and print the kth largest element. Duplicate values count separately.",
    difficulty: "Medium",
    tags: ["Arrays", "Sorting", "Heap"],
    constraints: ["1 <= array length <= 100000", "1 <= k <= array length"],
    examples: [{ input: "3 2 1 5 6 4 2", output: "5", explanation: "The second largest element is 5." }],
    testCases: [
      { input: "3 2 1 5 6 4 2", expectedOutput: "5", isHidden: false },
      { input: "3 2 3 1 2 4 5 5 6 4", expectedOutput: "4", isHidden: true },
      { input: "7 7 7 7 1", expectedOutput: "7", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Daily Temperatures",
    description: "Given daily temperatures separated by spaces, for each day find how many days must pass until a warmer temperature. Print the answers separated by spaces. Print 0 if no warmer day exists.",
    difficulty: "Medium",
    tags: ["Arrays", "Stack", "Monotonic Stack"],
    constraints: ["1 <= number of temperatures <= 100000"],
    examples: [{ input: "73 74 75 71 69 72 76 73", output: "1 1 4 2 1 1 0 0", explanation: "Each value represents the wait for a warmer day." }],
    testCases: [
      { input: "73 74 75 71 69 72 76 73", expectedOutput: "1 1 4 2 1 1 0 0", isHidden: false },
      { input: "30 40 50 60", expectedOutput: "1 1 1 0", isHidden: true },
      { input: "90 80 70", expectedOutput: "0 0 0", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Coin Change",
    description: "The first input integer is the target amount. All remaining integers are coin denominations. Find the minimum number of coins needed to make the amount. Print -1 if it is impossible. You may use each denomination unlimited times.",
    difficulty: "Medium",
    tags: ["Dynamic Programming", "Arrays"],
    constraints: ["0 <= amount <= 10000", "1 <= number of coin denominations <= 100"],
    examples: [{ input: "11 1 2 5", output: "3", explanation: "11 can be made using 5 + 5 + 1." }],
    testCases: [
      { input: "11 1 2 5", expectedOutput: "3", isHidden: false },
      { input: "3 2", expectedOutput: "-1", isHidden: true },
      { input: "0 1 2", expectedOutput: "0", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Longest Increasing Subsequence",
    description: "Given an array of integers separated by spaces, find the length of the longest strictly increasing subsequence. The selected elements do not need to be adjacent.",
    difficulty: "Medium",
    tags: ["Dynamic Programming", "Binary Search", "Arrays"],
    constraints: ["1 <= array length <= 2500"],
    examples: [{ input: "10 9 2 5 3 7 101 18", output: "4", explanation: "One longest increasing subsequence is 2, 3, 7, 18." }],
    testCases: [
      { input: "10 9 2 5 3 7 101 18", expectedOutput: "4", isHidden: false },
      { input: "0 1 0 3 2 3", expectedOutput: "4", isHidden: true },
      { input: "7 7 7 7", expectedOutput: "1", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Maximum Product Subarray",
    description: "Given an array of integers separated by spaces, find the contiguous subarray with the largest product. Print that maximum product.",
    difficulty: "Medium",
    tags: ["Arrays", "Dynamic Programming"],
    constraints: ["1 <= array length <= 20000", "-10 <= each element <= 10"],
    examples: [{ input: "2 3 -2 4", output: "6", explanation: "The subarray [2, 3] has the maximum product of 6." }],
    testCases: [
      { input: "2 3 -2 4", expectedOutput: "6", isHidden: false },
      { input: "-2 0 -1", expectedOutput: "0", isHidden: true },
      { input: "-2 3 -4", expectedOutput: "24", isHidden: true }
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

    console.log(`${problems.length} Medium problems added or updated successfully.`);
  } catch (error) {
    console.error("Error adding Medium problems:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedProblems();
