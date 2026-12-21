
import {
  registerUser as createAccount,
  loginUser as authenticateUser,
  revokeDemoSession
} from "../services/authService.js";

export const registerUser = async (req, res) => {
  try {
    const result = await createAccount({
      full_name: req.body.full_name,
      email: req.body.email,
      password: req.body.password
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user: result.user,
      token: result.token,
      mode: result.mode
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Registration failed."
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const result = await authenticateUser({
      email: req.body.email,
      password: req.body.password
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: result.user,
      token: result.token,
      mode: result.mode
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || "Login failed."
    });
  }
};

export const logoutUser = (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      revokeDemoSession(token);
    }

    return res.status(200).json({
      success: true,
      message: "Logged out successfully."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed."
    });
  }
};
