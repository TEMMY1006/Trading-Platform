import express from "express";
import {
  getAllMarkets,
  getMarketById
} from "../controllers/marketController.js";

const router = express.Router();

router.get("/", getAllMarkets);
router.get("/:id", getMarketById);

export default router;