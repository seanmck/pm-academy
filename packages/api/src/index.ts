import express from "express";
import cors from "cors";
import { initDb } from "./db.js";
import { authMiddleware } from "./middleware/auth.js";
import authRouter from "./routes/auth.js";
import profileRouter from "./routes/profile.js";
import progressRouter from "./routes/progress.js";
import personalizeRouter from "./routes/personalize.js";
import coachRouter from "./routes/coach.js";
import caseStudyRouter from "./routes/caseStudy.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check (no auth required)
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Auth exchange routes (no auth middleware — these issue tokens)
app.use("/api/auth", authRouter);

// Auth middleware for all other /api routes
app.use("/api", authMiddleware);

// Mount routes
app.use("/api", profileRouter);
app.use("/api", progressRouter);
app.use("/api", personalizeRouter);
app.use("/api", coachRouter);
app.use("/api", caseStudyRouter);

async function start() {
  try {
    await initDb();
    console.log("Database initialized");
  } catch (err) {
    console.error("Failed to initialize database:", err);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`API server running on port ${PORT}`);
  });
}

start();
