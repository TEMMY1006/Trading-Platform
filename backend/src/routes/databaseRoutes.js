import express from "express";

import {
  testDatabase,
  getDatabaseStatus
} from "../controllers/databaseController.js";

const router = express.Router();

router.get("/db-test", testDatabase);
router.get("/db-status", getDatabaseStatus);

export default router;