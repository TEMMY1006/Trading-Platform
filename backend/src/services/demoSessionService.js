
import crypto from "node:crypto";

const demoSessions = new Map();

const fingerprint = (token) =>
  crypto
    .createHash("sha256")
    .update(String(token))
    .digest("hex")
    .slice(0, 12);

// CREATE SESSION
export const createDemoSession = (userId) => {
  if (!userId) {
    throw new Error("A demo user ID is required.");
  }

  const token = crypto.randomUUID();

  demoSessions.set(token, {
    userId,
    createdAt: new Date().toISOString()
  });

  console.log("SESSION CREATED:", {
    userId,
    fingerprint: fingerprint(token),
    totalSessions: demoSessions.size
  });

  return {
    token,
    userId,
    mode: "paper-trading"
  };
};

// GET SESSION
export const getDemoSession = (token) => {
  if (!token) return null;

  const session = demoSessions.get(token);

  console.log("SESSION LOOKUP:", {
    fingerprint: fingerprint(token),
    found: Boolean(session),
    totalSessions: demoSessions.size
  });

  return session || null;
};

// REVOKE SESSION
export const revokeDemoSession = (token) => {
  if (!token) return false;

  return demoSessions.delete(token);
};

// CLEAR SESSIONS
export const clearDemoSessions = () => {
  demoSessions.clear();
  console.log("ALL DEMO SESSIONS CLEARED.");
};

export default {
  createDemoSession,
  getDemoSession,
  revokeDemoSession,
  clearDemoSessions
};
