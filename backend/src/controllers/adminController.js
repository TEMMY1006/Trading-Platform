
import {
  getAdminDashboardStats,
  getUsers,
  getUserDetails,
  changeUserStatus,
  getUserActivity,
  getAdminAuditLogs
} from "../services/adminService.js";

// GET ADMIN DASHBOARD STATISTICS
export const getDashboardStats = async (req, res) => {
  try {
    const stats = await getAdminDashboardStats();

    return res.status(200).json({
      success: true,
      message: "Admin dashboard statistics retrieved.",
      data: stats
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve dashboard statistics."
    });
  }
};

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const search = String(req.query.search || "").trim();

    if (search.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Search query is too long."
      });
    }

    const users = await getUsers(search);

    return res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    console.error("Admin users error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve users."
    });
  }
};

// GET SINGLE USER
export const getSingleUser = async (req, res) => {
  try {
    const user = await getUserDetails(req.params.id);

    return res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// BLOCK USER
export const blockUser = async (req, res) => {
  try {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID."
      });
    }

    const user = await changeUserStatus({
      adminId: req.user.id,
      targetUserId: userId,
      isBlocked: true
    });

    return res.status(200).json({
      success: true,
      message: "User account blocked successfully.",
      data: user
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// UNBLOCK USER
export const unblockUser = async (req, res) => {
  try {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID."
      });
    }

    const user = await changeUserStatus({
      adminId: req.user.id,
      targetUserId: userId,
      isBlocked: false
    });

    return res.status(200).json({
      success: true,
      message: "User account unblocked successfully.",
      data: user
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET USER ACTIVITY
export const getUserActivityHistory = async (req, res) => {
  try {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID."
      });
    }

    const activity = await getUserActivity(userId);

    return res.status(200).json({
      success: true,
      count: activity.length,
      data: activity
    });
  } catch (error) {
    console.error("User activity error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve user activity."
    });
  }
};

// GET ADMIN AUDIT LOGS
export const getAuditLogs = async (req, res) => {
  try {
    const logs = await getAdminAuditLogs();

    return res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    console.error("Admin audit logs error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve audit logs."
    });
  }
};
