import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();
// BUG FIX SV-001: Restrict CORS to explicitly configured frontend origins.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map((origin) => origin.trim()).filter(Boolean);
const app = express();
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  const error = new Error("Origin is not allowed by CORS"); error.statusCode = 403; return callback(error);
}, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);
// BUG FIX SV-003: JSON 404 follows all route mounts.
app.use(notFound);
app.use(errorHandler);
// BUG FIX SV-004: Validate required configuration before connecting.
const missingEnv = ["MONGO_URI", "JWT_SECRET"].filter((key) => !process.env[key]?.trim());
if (missingEnv.length) { console.error(`Missing required environment variable(s): ${missingEnv.join(", ")}`); process.exit(1); }
const port = Number(process.env.PORT || 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) { console.error("PORT must be an integer between 1 and 65535"); process.exit(1); }
mongoose.connect(process.env.MONGO_URI).then(() => app.listen(port, () => console.log(`TaskFlow API listening on ${port}`))).catch((err) => {
  console.error("MongoDB connection failed:", err.message); process.exit(1);
});
