
import crypto from "node:crypto";

const demoSessions = new Map();

export const createDemoSession = (userId) => {
  if (!userId) {
    throw new Error("A demo user ID is required.");
  }

  const token = crypto.randomUUID();

  demoSessions.set(token, {
    userId,
    createdAt: new Date().toISOString()
  });

  return {
    token,
    userId,
    mode: "paper-trading"
  };
};

export const getDemoSession = (token) => {
  if (!token) return null;

  return demoSessions.get(token) || null;
};

export const revokeDemoSession = (token) => {
  if (!token) return false;

  return demoSessions.delete(token);
};

export const clearDemoSessions = () => {
  demoSessions.clear();
};

export default {
  createDemoSession,
  getDemoSession,
  revokeDemoSession,
  clearDemoSessions
};
