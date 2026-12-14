export const registerUser = (req, res) => {
  res.status(501).json({
    success: false,
    message: "Registration is not enabled in this demo version."
  });
};

export const loginUser = (req, res) => {
  res.status(501).json({
    success: false,
    message: "Login is not enabled in this demo version."
  });
};

export const logoutUser = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Demo logout completed."
  });
};