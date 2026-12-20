
import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./src/routes/authRoutes.js";
import problemRoutes from "./src/routes/problemRoutes.js";
import submissionRoutes from "./src/routes/submissionRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
const app = express();

// Security middleware
app.use(helmet());


// Allow requests from our React frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse incoming JSON data
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/dashboard", dashboardRoutes);
// Health-check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CodeArena API is running successfully!",
  });
});

export default app;
