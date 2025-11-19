import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import {
  getHostawayReviews,
  updateReviewStatus,
  getDashboardStats,
} from "./controllers/reviewController";
import { getGoogleReviewsResearch } from "./controllers/googleReviewsController";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
const allowedOrigins = [
  'https://flex-living-dashboard-f9sqfdnpq-derejes-projects-748af4ba.vercel.app',
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));




app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    service: "Reviews Dashboard API",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
  });
});

app.get("/api/reviews/hostaway", getHostawayReviews);
app.get("/api/dashboard/stats", getDashboardStats);
app.patch("/api/reviews/:reviewId/status", updateReviewStatus);

app.get("/api/google/research", getGoogleReviewsResearch);

app.use((req, res, next) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Global error handler:", err);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
  }
);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(
    `📊 Hostaway Reviews API: http://localhost:${PORT}/api/reviews/hostaway`
  );
  console.log(
    `🔍 Google Reviews API: http://localhost:${PORT}/api/google/research`
  );
  console.log(`📈 Stats API: http://localhost:${PORT}/api/dashboard/stats`);
  console.log(` Health: http://localhost:${PORT}/api/health`);
});
