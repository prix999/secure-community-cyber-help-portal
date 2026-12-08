import { Router } from "express";
import {
  createReferral,
  getAllReferrals,
  getMyReferrals,
  updateReferralStatus,
} from "../controllers/referralControllers";
import {
  authenticateToken,
  requireAdmin,
} from "../middleware/authMiddleware";

const router = Router();

router.post("/", authenticateToken, createReferral);
router.get("/my", authenticateToken, getMyReferrals);
router.get("/admin", authenticateToken, requireAdmin, getAllReferrals);
router.patch(
  "/admin/:id/status",
  authenticateToken,
  requireAdmin,
  updateReferralStatus
);

export default router;
