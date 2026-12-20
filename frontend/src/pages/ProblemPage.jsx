
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";

const API_URL = "http://localhost:5000/api";

const languages = [
  { label: "Python", value: "python", editor: "python" },
  { label: "JavaScript", value: "javascript", editor: "javascript" },
  { label: "Java", value: "java", editor: "java" },
  { label: "C++", value: "cpp", editor: "cpp" },
];

const defaultCode = {
  python: "nums = [2, 7, 11, 15]\ntarget = 9\n\n# Write your solution here",
  javascript: "const nums = [2, 7, 11, 15];\nconst target = 9;\n\n// Write your solution here",
  java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}",
  cpp: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}",
};

const terminalStatuses = [
  "Accepted",
  "Wrong Answer",
  "Time Limit Exceeded",
  "Compilation Error",
  "Runtime Error",
  "Memory Limit Exceeded",
  "Internal Error",
];

function ProblemPage() {
  const { id } = useParams();

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(defaultCode.python);

  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [runError, setRunError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const response = await fetch(`${API_URL}/problems/${id}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Problem not found");
        }

        setProblem(result.data || result.problem || result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProblem();
  }, [id]);

  useEffect(() => {
    if (!problem) return;

    const starterCode = problem.starterCode || {};
    const selectedCode =
      starterCode[language] || defaultCode[language];

    setCode(selectedCode);
  }, [language, problem]);

  // RUN CODE: Executes only visible sample test cases.
  const handleRun = async () => {
    const token = sessionStorage.getItem("codearena_token");

    if (!token) {
      setRunError("Please log in before running your code.");
      return;
    }

    setRunning(true);
    setRunResult(null);
    setRunError("");

    try {
      const response = await fetch(`${API_URL}/submissions/run`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          problemId: id,
          code,
          language,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Code execution failed.");
      }

      setRunResult(result.result || result.data || result);
    } catch (err) {
      setRunError(err.message);
    } finally {
      setRunning(false);
    }
  };

  // SUBMIT CODE: Executes all test cases and saves the submission.
  const handleSubmit = async () => {
    const token = sessionStorage.getItem("codearena_token");

    if (!token) {
      setSubmissionError("Please log in before submitting your code.");
      return;
    }

    setSubmitting(true);
    setSubmissionResult(null);
    setSubmissionError("");

    try {
      const response = await fetch(`${API_URL}/submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          problemId: id,
          code,
          language,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      const submissionId = result.submission?._id;

      if (!submissionId) {
        throw new Error("Submission ID was not returned.");
      }

      let finalSubmission = null;

      for (let attempt = 0; attempt < 60; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const statusResponse = await fetch(
          `${API_URL}/submissions/${submissionId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const statusResult = await statusResponse.json();

        if (!statusResponse.ok) {
          throw new Error(
            statusResult.message || "Could not fetch submission result."
          );
        }

        const currentSubmission = statusResult.submission;

        if (terminalStatuses.includes(currentSubmission.status)) {
          finalSubmission = currentSubmission;
          break;
        }
      }

      if (!finalSubmission) {
        throw new Error(
          "Execution is taking longer than expected. Please check your submissions again."
        );
      }

      setSubmissionResult(finalSubmission);
    } catch (err) {
      setSubmissionError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="problem-container">Loading problem...</div>;
  }

  if (error) {
    return <div className="problem-container error">{error}</div>;
  }

  if (!problem) {
    return <div className="problem-container">Problem not found.</div>;
  }

  const selectedLanguage = languages.find(
    (item) => item.value === language
  );

  return (
    <div className="problem-page">
      <header className="problem-navbar">
        <Link to="/" className="brand">
          CodeArena<span>.</span>
        </Link>

        <Link to="/" className="back-link">
          ← All Problems
        </Link>
      </header>

      <main className="workspace">
        <section className="problem-content">
          <span className={`difficulty ${problem.difficulty?.toLowerCase()}`}>
            {problem.difficulty}
          </span>

          <h1>{problem.title}</h1>

          <h2>Problem Description</h2>
          <p className="description">{problem.description}</p>

          {problem.examples?.map((example, index) => (
            <div className="example-box" key={index}>
              <h3>Example {index + 1}</h3>
              <p><strong>Input:</strong> {example.input}</p>
              <p><strong>Output:</strong> {example.output}</p>

              {example.explanation && (
                <p><strong>Explanation:</strong> {example.explanation}</p>
              )}
            </div>
          ))}

          {problem.constraints?.length > 0 && (
            <div className="constraints">
              <h3>Constraints</h3>
              <ul>
                {problem.constraints.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="editor-panel">
          <div className="editor-toolbar">
            <h2>Code Editor</h2>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              disabled={submitting || running}
            >
              {languages.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          
<Editor
  height="520px"
  language={selectedLanguage.editor}
  theme={
    document.documentElement.getAttribute("data-theme") === "light"
      ? "vs"
      : "vs-dark"
  }
  value={code}
  onChange={(value) => setCode(value ?? "")}
  onMount={(editor) => {
    editor.focus();
  }}
  options={{
    minimap: { enabled: false },
    fontSize: 14,
    automaticLayout: true,
    readOnly: false,
    domReadOnly: false,
    contextmenu: true,
    tabSize: 4,
    quickSuggestions: true,
    selectionClipboard: false,
  }}
/>


          <div className="editor-footer">
            <span>Language: {selectedLanguage.label}</span>
            <span>CodeArena Editor</span>
          </div>

          <div className="submit-section">
            <div className="editor-actions">
              <button
                className="solve-btn"
                onClick={handleRun}
                disabled={running || submitting}
              >
                {running ? "Running..." : "▶ Run Code"}
              </button>

              <button
                className="solve-btn"
                onClick={handleSubmit}
                disabled={submitting || running}
              >
                {submitting ? "Submitting..." : "Submit Code"}
              </button>
            </div>

            {running && (
              <p className="message">
                Running your code against the sample test cases...
              </p>
            )}

            {runError && (
              <p className="error">{runError}</p>
            )}

            {runResult && (
              <div className="submission-result">
                <h3>Run Result: {runResult.status || "Completed"}</h3>

                <p>
                  Sample test cases passed:{" "}
                  {runResult.testCasesPassed ?? 0} /{" "}
                  {runResult.totalTestCases ?? 0}
                </p>

                <p>
                  Execution time:{" "}
                  {runResult.executionTime ?? "N/A"} seconds
                </p>

                <p>
                  Memory used:{" "}
                  {runResult.memoryUsed ?? "N/A"} KB
                </p>

                {runResult.errorMessage && (
                  <pre>{runResult.errorMessage}</pre>
                )}

                {runResult.stdout && (
                  <>
                    <h4>Output</h4>
                    <pre>{runResult.stdout}</pre>
                  </>
                )}

                {runResult.stderr && (
                  <>
                    <h4>Error Output</h4>
                    <pre>{runResult.stderr}</pre>
                  </>
                )}
              </div>
            )}

            {submitting && (
              <p className="message">
                Your code is being submitted against all test cases. Please wait...
              </p>
            )}

            {submissionError && (
              <p className="error">{submissionError}</p>
            )}

            {submissionResult && (
              <div className="submission-result">
                <h3>
                  Submission Result: {submissionResult.status}
                </h3>

                <p>
                  Test cases passed:{" "}
                  {submissionResult.testCasesPassed} /{" "}
                  {submissionResult.totalTestCases}
                </p>

                <p>
                  Execution time:{" "}
                  {submissionResult.executionTime ?? "N/A"} seconds
                </p>

                <p>
                  Memory used:{" "}
                  {submissionResult.memoryUsed ?? "N/A"} KB
                </p>

                {submissionResult.errorMessage && (
                  <pre>{submissionResult.errorMessage}</pre>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProblemPage;
