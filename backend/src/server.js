
import dotenv from "dotenv";
import app from "./app.js";
import environment from "../config/environment.js";
import pool from "../config/database.js";

dotenv.config();

const PORT = environment.PORT;

// START COINPULSE SERVER
const startServer = async () => {
  try {
    // Test PostgreSQL connection
    await pool.query("SELECT 1");

    console.log("PostgreSQL connection successful.");

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log("---------------------------------------");
      console.log("           COINPULSE BACKEND");
      console.log("---------------------------------------");
      console.log(`Server: http://localhost:${PORT}`);
      console.log("Database: Connected");
      console.log("Environment:", environment.NODE_ENV);
      console.log("Mode: Paper Trading Demo");
      console.log("---------------------------------------");
      console.log("CoinPulse is ready.");
    });

    // Handle server errors
    server.on("error", (error) => {
      console.error("Server error:", error.message);
    });

    // Graceful shutdown
    const shutdown = async (signal) => {
      console.log(`\n${signal} received. Closing server...`);

      server.close(async () => {
        try {
          await pool.end();
          console.log("Database connection closed.");
          console.log("CoinPulse stopped successfully.");
          process.exit(0);
        } catch (error) {
          console.error("Shutdown error:", error.message);
          process.exit(1);
        }
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));

  } catch (error) {
    console.error("---------------------------------------");
    console.error("COINPULSE STARTUP FAILED");
    console.error("---------------------------------------");
    console.error(error.message);
    console.error("Check your PostgreSQL and environment configuration.");
    process.exit(1);
  }
};

startServer();
