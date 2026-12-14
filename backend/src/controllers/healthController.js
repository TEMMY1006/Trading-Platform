
export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to CoinPulse API",
    status: "Healthy",
    mode: "Paper Trading Demo",
    timestamp: new Date().toISOString()
  });
};
