
import express from "express";
import helmet from "helmet";
import corsMiddleware from "../config/cors.js";

import healthRoutes from "./routes/healthRoutes.js";
import databaseRoutes from "./routes/databaseRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import marketRoutes from "./routes/marketRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import currencyRoutes from "./routes/currencyRoutes.js";

import { requireAuth } from "./middleware/authMiddleware.js";
import notFoundMiddleware from "./middleware/notFoundMiddleware.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(helmet());
app.use(corsMiddleware);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to CoinPulse API",
    mode: "Paper Trading Demo"
  });
});

app.use("/api", healthRoutes);
app.use("/api", databaseRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/markets", marketRoutes);
app.use("/api/currency", currencyRoutes);

app.use("/api/users", requireAuth, userRoutes);
app.use("/api/wallets", requireAuth, walletRoutes);
app.use("/api/portfolio", requireAuth, portfolioRoutes);
app.use("/api/orders", requireAuth, orderRoutes);
app.use("/api/transactions", requireAuth, transactionRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
