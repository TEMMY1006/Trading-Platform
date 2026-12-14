import express from "express";

import {
  getPortfolio,
  getPortfolioAsset
} from "../controllers/portfolioController.js";

const router = express.Router();

router.get("/", getPortfolio);
router.get("/:symbol", getPortfolioAsset);

export default router;