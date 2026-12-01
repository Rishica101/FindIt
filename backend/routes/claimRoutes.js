import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  createClaim,
  getMyClaims,
  getClaimsForMyItems,
  updateClaimStatus
} from "../controllers/claimController.js";

const router = express.Router();

router.use(protect);

router.post("/:itemId", createClaim);
router.get("/mine", getMyClaims);
router.get("/received", getClaimsForMyItems);
router.patch("/:id/status", updateClaimStatus);

export default router;
