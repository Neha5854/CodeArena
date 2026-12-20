
import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProblemPage from "./pages/ProblemPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import "./App.css";

const API_URL = "http://localhost:5000/api";

function HomePage() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(sessionStorage.getItem("codearena_token"))
  );

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const response = await fetch(
          `${API_URL}/problems?page=1&limit=100`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load problems");
        }

        setProblems(
          Array.isArray(result)
            ? result
            : result.data || result.problems || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const matchesDifficulty =
        difficulty === "All" || problem.difficulty === difficulty;

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        problem.title?.toLowerCase().includes(search) ||
        problem.tags?.some((tag) =>
          tag.toLowerCase().includes(search)
        );

      return matchesDifficulty && matchesSearch;
    });
  }, [problems, difficulty, searchTerm]);

  const handleLogout = () => {
    sessionStorage.removeItem("codearena_token");
    setIsLoggedIn(false);
  };

  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand">
          CodeArena<span>.</span>
        </Link>

        <nav>
  <Link to="/">Problems</Link>
  {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}
  <a href="#contests">Contests</a>
  <a href="#leaderboard">Leaderboard</a>
</nav>

        {isLoggedIn ? (
          <button className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        )}
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">PRACTICE. COMPETE. IMPROVE.</p>

            <h1>
              Build your coding skills.
              <span> One challenge at a time.</span>
            </h1>

            <p className="hero-description">
              Practice programming, solve real coding challenges, and
              strengthen your problem-solving skills with CodeArena.
            </p>

            <a href="#practice" className="hero-btn">
              Explore Problems <span>→</span>
            </a>

            <div className="hero-highlights">
              <span><i /> Multiple programming languages</span>
              <span><i /> Real-time code execution</span>
            </div>
          </div>

          <div className="hero-decoration" aria-hidden="true">
            <div className="code-window">
              <div className="code-window-header">
                <span /><span /><span />
                <p>solution.py</p>
              </div>

              <div className="code-window-body">
                <p><span>01</span> <b>def</b> solve_problem():</p>
                <p><span>02</span> &nbsp;&nbsp; challenges = <em>3</em></p>
                <p><span>03</span> &nbsp;&nbsp; practice = <strong>True</strong></p>
                <p><span>04</span> &nbsp;&nbsp; <b>return</b> success</p>
                <p><span>05</span></p>
                <div className="code-success">✓ Ready to execute</div>
              </div>
            </div>

            <div className="hero-orb orb-one" />
            <div className="hero-orb orb-two" />
          </div>
        </section>

        <section className="problems-section" id="practice">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">YOUR NEXT CHALLENGE</p>
              <h2>Practice Problems</h2>
              <p>Choose a problem, write your solution, and test your skills.</p>
            </div>

            <span className="problem-count">
              {filteredProblems.length} of {problems.length} Problems
            </span>
          </div>

          <div className="problem-filters">
            <input
              type="text"
              className="problem-search"
              placeholder="Search problems or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="difficulty-filter"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button
              className="reset-filter"
              onClick={() => {
                setSearchTerm("");
                setDifficulty("All");
              }}
              type="button"
            >
              Reset
            </button>
          </div>

          {loading && <p className="message">Loading problems...</p>}

          {error && <p className="error">{error}</p>}

          {!loading && !error && filteredProblems.length === 0 && (
            <p className="message">
              No matching problems found. Try another search or reset filters.
            </p>
          )}

          <div className="problem-list">
            {filteredProblems.map((problem, index) => (
              <article className="problem-card" key={problem._id}>
                <div className="problem-card-main">
                  <div className="problem-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="problem-card-info">
                    <h3>{problem.title}</h3>

                    <div className="tags">
                      <span
                        className={`difficulty ${problem.difficulty?.toLowerCase()}`}
                      >
                        {problem.difficulty}
                      </span>

                      {problem.tags?.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  to={`/problems/${problem._id}`}
                  className="solve-btn"
                >
                  Solve Challenge <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <Link to="/" className="brand">
            CodeArena<span>.</span>
          </Link>
          <p>Keep learning. Keep building. Keep solving.</p>
        </footer>
      </main>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("codearena_theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("codearena_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/problems/:id" element={<ProblemPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        type="button"
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        <span className="theme-toggle-icon">
          {theme === "dark" ? "☀" : "☾"}
        </span>
        <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
      </button>
    </BrowserRouter>
  );
}

export default App;
