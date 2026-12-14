import express from "express";

import {
  getWallets,
  getWalletByCurrency
} from "../controllers/walletController.js";

const router = express.Router();

router.get("/", getWallets);
router.get("/:currency", getWalletByCurrency);

export default router;