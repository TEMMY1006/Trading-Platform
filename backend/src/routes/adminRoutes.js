
import express from "express";

import {
  getDashboardStats,
  getAllUsers,
  getSingleUser,
  blockUser,
  unblockUser,
  getUserActivityHistory,
  getAuditLogs
} from "../controllers/adminController.js";

import {
  requireAuth,
  requireAdmin
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect every admin endpoint
router.use(requireAuth);
router.use(requireAdmin);

// Dashboard
router.get("/dashboard", getDashboardStats);

// User management
router.get("/users", getAllUsers);
router.get("/users/:id", getSingleUser);

// Account status management
router.patch("/users/:id/block", blockUser);
router.patch("/users/:id/unblock", unblockUser);

// Activity monitoring
router.get("/users/:id/activity", getUserActivityHistory);

// Administrator audit history
router.get("/audit-logs", getAuditLogs);

export default router;
