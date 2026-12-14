
import pg from "pg";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const { Pool } = pg;

// Check database configuration without exposing your password
console.log("-----------------------------------");
console.log("   COINPULSE DATABASE CONFIG");
console.log("-----------------------------------");
console.log("DB HOST:", process.env.DB_HOST);
console.log("DB PORT:", process.env.DB_PORT);
console.log("DB NAME:", process.env.DB_NAME);
console.log("DB USER:", process.env.DB_USER);
console.log(
  "DB PASSWORD LOADED:",
  Boolean(process.env.DB_PASSWORD)
);
console.log("-----------------------------------");

// Create PostgreSQL connection pool
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "coinpulse",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD
});

// Handle unexpected database errors
pool.on("error", (error) => {
  console.error(
    "Unexpected PostgreSQL error:",
    error.message
  );
});

// Test database connection
export async function testDatabaseConnection() {
  try {
    const result = await pool.query(
      `SELECT current_database() AS database,
              current_user AS username,
              NOW() AS connected_at`
    );

    console.log("Database connection successful!");
    console.log("Database:", result.rows[0].database);
    console.log("User:", result.rows[0].username);

    return true;
  } catch (error) {
    console.error(
      "Database connection failed:",
      error.message
    );

    return false;
  }
}

export default pool;
