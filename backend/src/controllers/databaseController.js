
import pool from "../../config/database.js";

export const testDatabase = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        current_database() AS database,
        current_user AS username,
        NOW() AS connected_at
    `);

    res.status(200).json({
      success: true,
      message: "CoinPulse database connected successfully",
      data: result.rows[0]
    });

  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
};

export const getDatabaseStatus = async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      database: "Connected"
    });

  } catch (error) {
    console.error("Database status error:", error.message);

    res.status(500).json({
      success: false,
      database: "Disconnected"
    });
  }
};
