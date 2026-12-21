import pool from "../../config/database.js";

const activityMiddleware = (req, res, next) => {
  const userId = req.user?.id;

  if (!userId) {
    return next();
  }

  res.on("finish", async () => {
    // Record successful requests only.
    if (res.statusCode >= 400) return;

    try {
      await pool.query(
        `INSERT INTO user_activity_logs
          (user_id, event_type, page)
         VALUES ($1, $2, $3)`,
        [
          userId,
          `${req.method}_REQUEST`,
          req.originalUrl.split("?")[0]
        ]
      );
    } catch (error) {
      console.error("Activity tracking error:", error.message);
    }
  });

  next();
};

export default activityMiddleware;