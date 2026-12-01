
import express from "express";

import {
  getItems,
  getItemById,
  getPossibleMatches,
  createItem,
  updateItem,
  deleteItem
} from "../controllers/ItemController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getItems);
router.get("/:id/matches", getPossibleMatches);
router.get("/:id", getItemById);

// Protected routes
router.post("/", protect, createItem);
router.put("/:id", protect, updateItem);
router.delete("/:id", protect, deleteItem);

export default router;
