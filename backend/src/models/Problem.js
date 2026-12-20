
import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    tags: {
      type: [String],
      default: [],
    },

    constraints: {
      type: [String],
      default: [],
    },

    examples: [
      {
        input: {
          type: String,
          required: true,
        },

        output: {
          type: String,
          required: true,
        },

        explanation: {
          type: String,
          default: "",
        },
      },
    ],

    testCases: [
      {
        input: {
          type: String,
          required: true,
        },

        expectedOutput: {
          type: String,
          required: true,
        },

        isHidden: {
          type: Boolean,
          default: true,
        },
      },
    ],

    starterCode: {
      type: Map,
      of: String,
      default: {},
    },

    timeLimit: {
      type: Number,
      default: 2,
    },

    memoryLimit: {
      type: Number,
      default: 256,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

problemSchema.index({ difficulty: 1 });
problemSchema.index({ tags: 1 });

const Problem = mongoose.model("Problem", problemSchema);

export default Problem;
