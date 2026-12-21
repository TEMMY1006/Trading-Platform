
import Admin from "../models/Admin.js";
import pool from "../../config/database.js";

export const getAdminDashboardStats = async () => {
  const [totalUsers, blockedUsers, activeUsers] =
    await Promise.all([
      Admin.getTotalUsers(),
      Admin.getBlockedUsers(),
      Admin.getActiveUsers()
    ]);

  return {
    totalUsers,
    blockedUsers,
    activeUsers,
    mode: "paper-trading"
  };
};

export const getUsers = async (search = "") => {
  return Admin.getAllUsers(search);
};

export const getUserDetails = async (id) => {
  const user = await Admin.getUserById(id);

  if (!user) {
    throw new Error("User not found.");
  }

  return user;
};

export const changeUserStatus = async ({
  adminId,
  targetUserId,
  isBlocked
}) => {
  if (Number(adminId) === Number(targetUserId)) {
    throw new Error("You cannot block your own administrator account.");
  }

  const targetUser = await Admin.getUserById(targetUserId);

  if (!targetUser) {
    throw new Error("User not found.");
  }

  if (targetUser.role === "admin") {
    throw new Error("Administrator accounts cannot be blocked here.");
  }

  const updatedUser = await Admin.updateUserStatus(
    targetUserId,
    isBlocked
  );

  await pool.query(
    `INSERT INTO admin_audit_logs
      (admin_user_id, action, target_user_id, details)
     VALUES ($1, $2, $3, $4)`,
    [
      adminId,
      isBlocked ? "BLOCK_USER" : "UNBLOCK_USER",
      targetUserId,
      `Account ${isBlocked ? "blocked" : "unblocked"} by administrator.`
    ]
  );

  return updatedUser;
};

export const getUserActivity = async (userId) => {
  const result = await pool.query(
    `SELECT id, event_type, page, created_at
     FROM user_activity_logs
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT 100`,
    [userId]
  );

  return result.rows;
};

export const getAdminAuditLogs = async () => {
  const result = await pool.query(
    `SELECT
       logs.id,
       logs.action,
       logs.details,
       logs.created_at,
       admin.full_name AS admin_name,
       target.full_name AS target_name
     FROM admin_audit_logs logs
     LEFT JOIN users admin ON admin.id = logs.admin_user_id
     LEFT JOIN users target ON target.id = logs.target_user_id
     ORDER BY logs.created_at DESC
     LIMIT 100`
  );

  return result.rows;
};
