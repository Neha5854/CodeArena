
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
    title: "Reverse a String",
    description: "Given a string, reverse its characters and print the reversed string.",
    difficulty: "Easy",
    tags: ["Strings"],
    constraints: ["1 <= string length <= 100000"],
    examples: [{ input: "hello", output: "olleh", explanation: "The characters are reversed." }],
    testCases: [
      { input: "hello", expectedOutput: "olleh", isHidden: false },
      { input: "codearena", expectedOutput: "aneradoce", isHidden: true },
      { input: "a", expectedOutput: "a", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Check Palindrome",
    description: "Given a lowercase string, determine whether it reads the same forward and backward. Print true or false.",
    difficulty: "Easy",
    tags: ["Strings", "Two Pointers"],
    constraints: ["1 <= string length <= 100000", "The string contains lowercase English letters."],
    examples: [{ input: "racecar", output: "true", explanation: "racecar is the same in both directions." }],
    testCases: [
      { input: "racecar", expectedOutput: "true", isHidden: false },
      { input: "hello", expectedOutput: "false", isHidden: true },
      { input: "madam", expectedOutput: "true", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Find the Maximum Element",
    description: "Given an array of integers separated by spaces, find and print its largest element.",
    difficulty: "Easy",
    tags: ["Arrays"],
    constraints: ["1 <= number of elements <= 100000", "-1000000 <= element <= 1000000"],
    examples: [{ input: "3 5 1 9 2", output: "9", explanation: "9 is the largest element." }],
    testCases: [
      { input: "3 5 1 9 2", expectedOutput: "9", isHidden: false },
      { input: "-5 -2 -10", expectedOutput: "-2", isHidden: true },
      { input: "7", expectedOutput: "7", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Sum of Array Elements",
    description: "Given integers separated by spaces, calculate and print their sum.",
    difficulty: "Easy",
    tags: ["Arrays"],
    constraints: ["1 <= number of elements <= 100000"],
    examples: [{ input: "1 2 3 4", output: "10", explanation: "1 + 2 + 3 + 4 = 10." }],
    testCases: [
      { input: "1 2 3 4", expectedOutput: "10", isHidden: false },
      { input: "10 20 30", expectedOutput: "60", isHidden: true },
      { input: "-1 1 5", expectedOutput: "5", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Count Vowels",
    description: "Given a lowercase English string, count the vowels (a, e, i, o, u) and print the count.",
    difficulty: "Easy",
    tags: ["Strings"],
    constraints: ["1 <= string length <= 100000", "The string contains lowercase English letters."],
    examples: [{ input: "codearena", output: "5", explanation: "The vowels are o, e, a, e and a." }],
    testCases: [
      { input: "codearena", expectedOutput: "5", isHidden: false },
      { input: "rhythm", expectedOutput: "0", isHidden: true },
      { input: "education", expectedOutput: "5", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Contains Duplicate",
    description: "Given integers separated by spaces, determine whether any value appears more than once. Print true or false.",
    difficulty: "Easy",
    tags: ["Arrays", "HashSet"],
    constraints: ["1 <= number of elements <= 100000"],
    examples: [{ input: "1 2 3 1", output: "true", explanation: "The number 1 appears twice." }],
    testCases: [
      { input: "1 2 3 1", expectedOutput: "true", isHidden: false },
      { input: "1 2 3 4", expectedOutput: "false", isHidden: true },
      { input: "5 5", expectedOutput: "true", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Valid Anagram",
    description: "Given two lowercase strings separated by a space, determine whether they contain exactly the same characters with the same frequencies. Print true or false.",
    difficulty: "Easy",
    tags: ["Strings", "HashMap"],
    constraints: ["Both strings contain lowercase English letters."],
    examples: [{ input: "listen silent", output: "true", explanation: "Both strings contain the same characters." }],
    testCases: [
      { input: "listen silent", expectedOutput: "true", isHidden: false },
      { input: "hello world", expectedOutput: "false", isHidden: true },
      { input: "anagram nagaram", expectedOutput: "true", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Binary Search",
    description: "Given a sorted array of integers followed by a target integer, find the target's zero-based index. Print -1 if it is not present. The final integer in the input is the target.",
    difficulty: "Easy",
    tags: ["Arrays", "Binary Search"],
    constraints: ["1 <= array length <= 100000", "The array is sorted in ascending order."],
    examples: [{ input: "1 2 3 4 5 3", output: "2", explanation: "The target 3 is at index 2." }],
    testCases: [
      { input: "1 2 3 4 5 3", expectedOutput: "2", isHidden: false },
      { input: "2 4 6 8 10 7", expectedOutput: "-1", isHidden: true },
      { input: "5 10 15 20 5", expectedOutput: "0", isHidden: true }
    ],
    starterCode
  },
  {
    title: "Move Zeroes",
    description: "Given integers separated by spaces, move all zeroes to the end while preserving the relative order of non-zero elements. Print the resulting integers separated by spaces.",
    difficulty: "Easy",
    tags: ["Arrays", "Two Pointers"],
    constraints: ["1 <= number of elements <= 100000"],
    examples: [{ input: "0 1 0 3 12", output: "1 3 12 0 0", explanation: "Non-zero elements retain their order." }],
    testCases: [
      { input: "0 1 0 3 12", expectedOutput: "1 3 12 0 0", isHidden: false },
      { input: "0 0 1", expectedOutput: "1 0 0", isHidden: true },
      { input: "1 2 3", expectedOutput: "1 2 3", isHidden: true }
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
        {
          $set: {
            ...problem,
            isPublished: true
          }
        },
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
