
import axios from "axios";

const JUDGE0_URL =
  process.env.JUDGE0_URL || "http://127.0.0.1:2358";

const LANGUAGE_IDS = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
};

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const executeOnJudge0 = async ({
  code,
  language,
  input,
  timeLimit,
  memoryLimit,
}) => {
  const headers = {
    "X-Auth-Token": process.env.JUDGE0_AUTH_TOKEN,
    "Content-Type": "application/json",
  };

  const response = await axios.post(
    `${JUDGE0_URL}/submissions?base64_encoded=false&wait=false`,
    {
      source_code: code,
      language_id: LANGUAGE_IDS[language],
      stdin: input,
      cpu_time_limit: timeLimit,
      wall_time_limit: Math.max(timeLimit * 2, timeLimit + 1),
      memory_limit: memoryLimit * 1024,
    },
    { headers, timeout: 10000 }
  );

  const token = response.data.token;

  if (!token) {
    throw new Error("Judge0 did not return a submission token.");
  }

  for (let attempt = 0; attempt < 40; attempt++) {
    await delay(500);

    const result = await axios.get(
      `${JUDGE0_URL}/submissions/${token}?base64_encoded=false`,
      { headers, timeout: 10000 }
    );

    const statusId = result.data.status?.id;

    if (statusId !== 1 && statusId !== 2) {
      return result.data;
    }
  }

  return {
    status: { id: 5, description: "Time Limit Exceeded" },
    stderr: "Execution timed out while waiting for Judge0.",
  };
};

const executeCode = async ({
  code,
  language,
  testCases,
  timeLimit = 2,
  memoryLimit = 256,
}) => {
  if (!code || !language || !LANGUAGE_IDS[language]) {
    throw new Error("Valid code and a supported language are required.");
  }

  if (!process.env.JUDGE0_AUTH_TOKEN) {
    throw new Error("Judge0 authentication token is not configured.");
  }

  if (!testCases || testCases.length === 0) {
    throw new Error("No test cases are configured for this problem.");
  }

  let passed = 0;
  let totalExecutionTime = 0;
  let maximumMemoryUsed = 0;

  for (const testCase of testCases) {
    let result;

    try {
      result = await executeOnJudge0({
        code,
        language,
        input: testCase.input,
        timeLimit: Math.max(1, Number(timeLimit) || 2),
        memoryLimit: Math.max(32, Number(memoryLimit) || 256),
      });
    } catch (error) {
      return {
        status: "Internal Error",
        error: error.response?.data?.message || error.message,
        executionTime: totalExecutionTime,
        memoryUsed: maximumMemoryUsed,
        testCasesPassed: passed,
        totalTestCases: testCases.length,
      };
    }

    const statusId = result.status?.id;
    const description = result.status?.description || "";

    totalExecutionTime += Number(result.time || 0);
    maximumMemoryUsed = Math.max(
      maximumMemoryUsed,
      Number(result.memory || 0)
    );

    if (statusId !== 3) {
      let status = "Runtime Error";

      if (statusId === 5 || description.includes("Time Limit")) {
        status = "Time Limit Exceeded";
      } else if (statusId === 6) {
        status = "Compilation Error";
      } else if (statusId === 13 || statusId === 14) {
        status = "Internal Error";
      } else if (description.includes("Memory Limit")) {
        status = "Memory Limit Exceeded";
      }

      return {
        status,
        error:
          result.compile_output ||
          result.stderr ||
          result.message ||
          description,
        executionTime: totalExecutionTime,
        memoryUsed: maximumMemoryUsed,
        testCasesPassed: passed,
        totalTestCases: testCases.length,
      };
    }

    const actualOutput = (result.stdout || "")
      .replace(/\r\n/g, "\n")
      .trim();

    const expectedOutput = (testCase.expectedOutput || "")
      .replace(/\r\n/g, "\n")
      .trim();

    if (actualOutput !== expectedOutput) {
      return {
        status: "Wrong Answer",
        error: "Output did not match the expected output.",
        executionTime: totalExecutionTime,
        memoryUsed: maximumMemoryUsed,
        testCasesPassed: passed,
        totalTestCases: testCases.length,
      };
    }

    passed++;
  }

  return {
    status: "Accepted",
    error: "",
    executionTime: totalExecutionTime,
    memoryUsed: maximumMemoryUsed,
    testCasesPassed: passed,
    totalTestCases: testCases.length,
  };
};

export default executeCode;
