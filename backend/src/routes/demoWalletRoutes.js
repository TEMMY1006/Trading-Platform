
import express from "express";

import {
  getWallet,
  deposit,
  withdraw
} from "../controllers/demoWalletController.js";

import {
  getDemoWalletTransactions
} from "../controllers/demoWalletTransactionController.js";

const router = express.Router();

router.get("/", getWallet);
router.get("/transactions", getDemoWalletTransactions);
router.post("/deposit", deposit);
router.post("/withdraw", withdraw);

export default router;
