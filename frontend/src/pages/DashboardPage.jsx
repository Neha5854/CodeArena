
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api";

function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = sessionStorage.getItem("codearena_token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/dashboard`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (response.status === 401) {
          sessionStorage.removeItem("codearena_token");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(result.message || "Unable to load dashboard");
        }

        setStats(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (loading) {
    return <main className="dashboard-container"><p>Loading dashboard...</p></main>;
  }

  if (error) {
    return <main className="dashboard-container"><p className="error">{error}</p></main>;
  }

  if (!stats) return null;

  return (
    <main className="dashboard-container">
      <div className="dashboard-heading">
        <div>
          <p className="section-eyebrow">YOUR LEARNING OVERVIEW</p>
          <h1>Student Dashboard</h1>
          <p>Track your coding journey and submission history.</p>
        </div>

        <Link to="/" className="solve-btn">
          Practice Problems →
        </Link>
      </div>

      <section className="dashboard-stats">
        <div className="dashboard-stat-card">
          <span>Problems Solved</span>
          <strong>{stats.solvedProblems}</strong>
        </div>

        <div className="dashboard-stat-card">
          <span>Total Submissions</span>
          <strong>{stats.totalSubmissions}</strong>
        </div>

        <div className="dashboard-stat-card">
          <span>Accepted Submissions</span>
          <strong>{stats.acceptedSubmissions}</strong>
        </div>

        <div className="dashboard-stat-card">
          <span>Acceptance Rate</span>
          <strong>{stats.acceptanceRate}%</strong>
        </div>
      </section>

      <section className="dashboard-history">
        <div className="section-heading">
          <div>
            <h2>Recent Submissions</h2>
            <p>Your latest coding attempts.</p>
          </div>
        </div>

        {stats.recentSubmissions.length === 0 ? (
          <div className="dashboard-empty">
            <h3>No submissions yet</h3>
            <p>Solve your first problem to see your progress here.</p>
            <Link to="/" className="solve-btn">Explore Problems →</Link>
          </div>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Problem</th>
                  <th>Difficulty</th>
                  <th>Language</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {stats.recentSubmissions.map((submission) => (
                  <tr key={submission._id}>
                    <td>{submission.problemId?.title || "Problem unavailable"}</td>
                    <td>{submission.problemId?.difficulty || "-"}</td>
                    <td>{submission.language}</td>
                    <td>
                      <span className={`submission-status ${submission.status.toLowerCase().replaceAll(" ", "-")}`}>
                        {submission.status}
                      </span>
                    </td>
                    <td>{new Date(submission.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default DashboardPage;
