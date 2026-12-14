
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import {
  createDemoSession,
  getDemoSession,
  revokeDemoSession
} from "./demoSessionService.js";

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

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();

  const user = await User.findByEmail(normalizedEmail);

  if (!user || !(await bcrypt.compare(password || "", user.password_hash))) {
    throw new Error("Invalid email or password.");
  }

  const session = createDemoSession(user.id);

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email
    },
    token: session.token,
    mode: "paper-trading"
  };
};

export { getDemoSession, revokeDemoSession };
