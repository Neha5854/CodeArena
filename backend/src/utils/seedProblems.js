
import "dotenv/config";
import mongoose from "mongoose";
import Problem from "../models/Problem.js";

const seedProblems = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected for seeding!");

    const problemExists = await Problem.findOne({
      title: "Two Sum",
    });

    if (problemExists) {
      console.log("Two Sum already exists!");
      return;
    }

    await Problem.create({
      title: "Two Sum",

      description:
        "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.",

      difficulty: "Easy",

      tags: ["Array", "Hash Map"],

      constraints: [
        "2 <= nums.length <= 10000",
        "Each input has exactly one solution.",
        "You cannot use the same element twice.",
      ],

      examples: [
        {
          input: "nums = [2,7,11,15], target = 9",
          output: "[0,1]",
          explanation: "Because nums[0] + nums[1] = 9.",
        },
      ],

      testCases: [
        {
          input: "[2,7,11,15]\n9",
          expectedOutput: "[0,1]",
          isHidden: false,
        },
        {
          input: "[3,2,4]\n6",
          expectedOutput: "[1,2]",
          isHidden: true,
        },
        {
          input: "[3,3]\n6",
          expectedOutput: "[0,1]",
          isHidden: true,
        },
      ],

      starterCode: {
        javascript: "function twoSum(nums, target) {\n  // Write your code here\n}",
        python: "def two_sum(nums, target):\n    # Write your code here",
        java: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your code here\n    }\n}",
        cpp: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your code here\n    }\n};",
      },

      timeLimit: 2,
      memoryLimit: 256,
      isPublished: true,
    });

    console.log("Two Sum problem inserted successfully!");

  } catch (error) {
    console.error("Seeding error:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedProblems();
