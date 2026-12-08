
import { Router } from "express";
import {
  createIncident,
  getAllIncidents,
  getMyIncidents,
  updateIncidentStatus,
} from "../controllers/incidentControllers";
import {
  authenticateToken,
  requireAdmin,
} from "../middleware/authMiddleware";

const router = Router();

router.post("/", authenticateToken, createIncident);
router.get("/my", authenticateToken, getMyIncidents);
router.get("/admin", authenticateToken, requireAdmin, getAllIncidents);
router.patch(
  "/:id/status",
  authenticateToken,
  requireAdmin,
  updateIncidentStatus
);

export default router;
