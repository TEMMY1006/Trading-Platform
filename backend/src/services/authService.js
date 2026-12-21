
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import pool from "../../config/database.js";

import {
  createDemoSession,
  getDemoSession,
  revokeDemoSession
} from "./demoSessionService.js";

// REGISTER USER
export const registerUser = async ({ full_name, email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!full_name || !normalizedEmail || !password) {
    throw new Error("All fields are required.");
  }

  if (String(password).length < 8) {
    throw new Error("Password must contain at least 8 characters.");
  }

  const existingUser = await User.findByEmail(normalizedEmail);

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  const password_hash = await bcrypt.hash(password, 12);

  const user = await User.create({
    full_name: String(full_name).trim(),
    email: normalizedEmail,
    password_hash
  });

  const session = createDemoSession(user.id);

  return {
    user,
    token: session.token,
    mode: "paper-trading"
  };
};

// LOGIN USER
export const loginUser = async ({ email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();

  const user = await User.findByEmail(normalizedEmail);

  if (!user || !(await bcrypt.compare(password || "", user.password_hash))) {
    throw new Error("Invalid email or password.");
  }

  if (user.is_blocked) {
    throw new Error("Your account has been blocked. Please contact support.");
  }

  await User.updateLastLogin(user.id);

  const session = createDemoSession(user.id);

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role
    },
    token: session.token,
    mode: "paper-trading"
  };
};

// ADMIN LOGIN ACTIVITY
export const recordUserActivity = async (userId, eventType, page = null) => {
  await pool.query(
    `INSERT INTO user_activity_logs (user_id, event_type, page)
     VALUES ($1, $2, $3)`,
    [userId, eventType, page]
  );
};

export { getDemoSession, revokeDemoSession };
