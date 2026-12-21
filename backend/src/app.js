
import express from "express";
import helmet from "helmet";
import corsMiddleware from "../config/cors.js";

// Route imports
import healthRoutes from "./routes/healthRoutes.js";
import databaseRoutes from "./routes/databaseRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import demoWalletRoutes from "./routes/demoWalletRoutes.js";
import marketRoutes from "./routes/marketRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import currencyRoutes from "./routes/currencyRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// Middleware imports
import { requireAuth } from "./middleware/authMiddleware.js";
import activityMiddleware from "./middleware/activityMiddleware.js";
import notFoundMiddleware from "./middleware/notFoundMiddleware.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// GLOBAL MIDDLEWARE
app.use(helmet());
app.use(corsMiddleware);
app.use(express.json());

// API HOME
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to CoinPulse API",
    mode: "Paper Trading Demo"
  });
});

// PUBLIC ROUTES
app.use("/api", healthRoutes);
app.use("/api", databaseRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/markets", marketRoutes);
app.use("/api/currency", currencyRoutes);

// PROTECTED USER ROUTES WITH ACTIVITY TRACKING
app.use("/api/users", requireAuth, activityMiddleware, userRoutes);

app.use("/api/wallets", requireAuth, activityMiddleware, walletRoutes);

app.use(
  "/api/demo-wallet",
  requireAuth,
  activityMiddleware,
  demoWalletRoutes
);

app.use("/api/portfolio", requireAuth, activityMiddleware, portfolioRoutes);

app.use("/api/orders", requireAuth, activityMiddleware, orderRoutes);

app.use(
  "/api/transactions",
  requireAuth,
  activityMiddleware,
  transactionRoutes
);

// PROTECTED ADMIN ROUTES
app.use("/api/admin", adminRoutes);

// ERROR HANDLING
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
