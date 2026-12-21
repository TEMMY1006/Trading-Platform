
import pool from "../../config/database.js";
import { getDemoSession } from "../services/demoSessionService.js";

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // CHECK AUTHORIZATION HEADER
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Authentication token required."
      });
    }

    // VALIDATE BEARER FORMAT
    const parts = authHeader.trim().split(/\s+/);

    if (
      parts.length !== 2 ||
      parts[0].toLowerCase() !== "bearer"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authorization header format."
      });
    }

    const token = parts[1].trim();

    // SAFE DIAGNOSTIC LOGGING
    console.log("AUTH HEADER CHECK:", {
      scheme: parts[0],
      tokenLength: token.length,
      tokenFormatValid:
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token)
    });

    // VALIDATE SESSION
    const session = getDemoSession(token);

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired session."
      });
    }

    // FIND USER IN DATABASE
    const result = await pool.query(
      `SELECT id, full_name, email, role, is_blocked
       FROM users
       WHERE id = $1`,
      [session.userId]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User account not found."
      });
    }

    // CHECK ACCOUNT STATUS
    if (user.is_blocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked."
      });
    }

    // ATTACH USER TO REQUEST
    req.user = {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role
    };

    next();

  } catch (error) {
    console.error("Authentication error:", error);

    return res.status(500).json({
      success: false,
      message: "Authentication failed."
    });
  }
};

// ADMIN AUTHORIZATION
export const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Administrator access required."
    });
  }

  next();
};
