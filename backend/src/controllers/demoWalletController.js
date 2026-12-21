
import DemoWallet from "../models/DemoWallet.js";

export const getWallet = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const wallet = await DemoWallet.getBalance(userId);

    res.status(200).json({
      success: true,
      message: "Demo wallet retrieved successfully.",
      wallet
    });
  } catch (error) {
    next(error);
  }
};

export const deposit = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { amount } = req.body;

    const result = await DemoWallet.deposit(userId, amount);

    res.status(201).json({
      success: true,
      message: "Demo deposit completed successfully.",
      ...result
    });
  } catch (error) {
    next(error);
  }
};

export const withdraw = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { amount } = req.body;

    const result = await DemoWallet.withdraw(userId, amount);

    res.status(200).json({
      success: true,
      message: "Demo withdrawal completed successfully.",
      ...result
    });
  } catch (error) {
    next(error);
  }
};
