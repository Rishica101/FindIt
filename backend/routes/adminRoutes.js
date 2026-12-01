import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";

import {
  getAdminSummary,
  getAllUsers,
  deleteUser,
  adminDeleteItem
} from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/summary", getAdminSummary);
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.delete("/items/:id", adminDeleteItem);

export default router;
