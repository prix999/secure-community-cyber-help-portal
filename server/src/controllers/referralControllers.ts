import type { Response } from "express";
import type { ReferralStatus } from "../generated/prisma/client";
import type { AuthRequest } from "../middleware/authMiddleware";
import prisma from "../prisma";

const allowedReferralStatuses = new Set([
  "PENDING",
  "REFERRED",
  "COMPLETED",
]);

export async function createReferral(req: AuthRequest, res: Response) {
  const { message, incidentId } = req.body;

  if (
    (message !== undefined && message !== null && typeof message !== "string") ||
    (incidentId !== undefined &&
      incidentId !== null &&
      typeof incidentId !== "string")
  ) {
    return res.status(400).json({ message: "Invalid referral request." });
  }

  const normalizedMessage =
    typeof message === "string" ? message.trim() : "";

  if (normalizedMessage.length < 5) {
    return res.status(400).json({
      message: "Please describe the support you are requesting.",
    });
  }

  if (normalizedMessage.length > 2000) {
    return res.status(400).json({
      message: "Referral details must be 2000 characters or fewer.",
    });
  }

  const normalizedIncidentId =
    typeof incidentId === "string" && incidentId.trim()
      ? incidentId.trim()
      : null;

  try {
    if (normalizedIncidentId) {
      const ownedIncident = await prisma.incidentReport.findFirst({
        where: {
          id: normalizedIncidentId,
          userId: req.user!.userId,
        },
        select: { id: true },
      });

      if (!ownedIncident) {
        return res.status(404).json({
          message: "The selected incident report was not found.",
        });
      }
    }

    const referral = await prisma.referralRequest.create({
      data: {
        message: normalizedMessage,
        incidentId: normalizedIncidentId,
        userId: req.user!.userId,
      },
    });

    return res.status(201).json({
      message: "Referral request submitted successfully.",
      referral,
    });
  } catch (error) {
    console.error("Create referral request error:", error);
    return res.status(500).json({
      message: "Unable to submit the referral request.",
    });
  }
}

export async function getMyReferrals(req: AuthRequest, res: Response) {
  try {
    const referrals = await prisma.referralRequest.findMany({
      where: { userId: req.user!.userId },
      include: {
        incident: {
          select: { id: true, title: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({ referrals });
  } catch (error) {
    console.error("Fetch referral requests error:", error);
    return res.status(500).json({
      message: "Unable to retrieve your referral requests.",
    });
  }
}

export async function getAllReferrals(_req: AuthRequest, res: Response) {
  try {
    const referrals = await prisma.referralRequest.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        incident: {
          select: { id: true, title: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({ referrals });
  } catch (error) {
    console.error("Admin referral retrieval error:", error);
    return res.status(500).json({
      message: "Unable to retrieve referral requests.",
    });
  }
}

export async function updateReferralStatus(req: AuthRequest, res: Response) {
  const { status } = req.body;
  const referralId = req.params.id;

  if (
    typeof status !== "string" ||
    !allowedReferralStatuses.has(status)
  ) {
    return res.status(400).json({ message: "Invalid referral status." });
  }
  if (typeof referralId !== "string" || !referralId) {
    return res.status(400).json({ message: "Invalid referral request ID." });
  }

  try {
    const existing = await prisma.referralRequest.findUnique({
      where: { id: referralId },
      select: { id: true },
    });

    if (!existing) {
      return res.status(404).json({ message: "Referral request not found." });
    }

    const referral = await prisma.referralRequest.update({
      where: { id: referralId },
      data: { status: status as ReferralStatus },
    });

    return res.status(200).json({ referral });
  } catch (error) {
    console.error("Referral status update error:", error);
    return res.status(500).json({
      message: "Unable to update referral request status.",
    });
  }
}
