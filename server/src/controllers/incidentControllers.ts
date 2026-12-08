
import type { Response } from "express";
import type { IncidentStatus } from "../generated/prisma/client";
import type { AuthRequest } from "../middleware/authMiddleware";
import prisma from "../prisma";

const allowedIncidentStatuses = new Set([
  "SUBMITTED",
  "UNDER_REVIEW",
  "REFERRED",
  "CLOSED",
]);
const allowedIncidentCategories = new Set([
  "Phishing or suspicious message",
  "Online financial fraud",
  "Account compromised",
  "Identity misuse",
  "Harassment or harmful content",
  "Other",
]);

export async function createIncident(req: AuthRequest, res: Response) {
  try {
    const { title, category, description, incidentDate } = req.body;

    if (
      typeof title !== "string" ||
      typeof category !== "string" ||
      typeof description !== "string" ||
      title.trim().length < 3 ||
      !allowedIncidentCategories.has(category.trim()) ||
      description.trim().length < 10
    ) {
      return res.status(400).json({
        message: "Provide a valid title, category and incident description.",
      });
    }

    if (
      title.length > 150 ||
      category.length > 80 ||
      description.length > 5000
    ) {
      return res.status(400).json({
        message: "One or more fields exceed the allowed length.",
      });
    }

    let parsedDate: Date | undefined;

    if (incidentDate !== undefined && incidentDate !== null && incidentDate !== "") {
      if (
        typeof incidentDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(incidentDate)
      ) {
        return res.status(400).json({
          message: "Please provide a valid incident date.",
        });
      }

      parsedDate = new Date(incidentDate);

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== incidentDate ||
        parsedDate.getTime() > Date.now()
      ) {
        return res.status(400).json({
          message: "Please provide a valid incident date that is not in the future.",
        });
      }
    }

    const incident = await prisma.incidentReport.create({
      data: {
        title: title.trim(),
        category: category.trim(),
        description: description.trim(),
        incidentDate: parsedDate ?? null,
        userId: req.user!.userId,
      },
    });

    return res.status(201).json({
      message: "Incident report submitted successfully.",
      incident,
    });
  } catch (error) {
    console.error("Create incident error:", error);
    return res.status(500).json({
      message: "Unable to submit incident report.",
    });
  }
}

export async function getMyIncidents(req: AuthRequest, res: Response) {
  try {
    const incidents = await prisma.incidentReport.findMany({
      where: {
        userId: req.user!.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      incidents,
    });
  } catch (error) {
    console.error("Fetch incidents error:", error);
    return res.status(500).json({
      message: "Unable to retrieve your incident reports.",
    });
  }
}

export async function getAllIncidents(_req: AuthRequest, res: Response) {
  try {
    const incidents = await prisma.incidentReport.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({ incidents });
  } catch (error) {
    console.error("Admin incident retrieval error:", error);
    return res.status(500).json({
      message: "Unable to retrieve incident reports.",
    });
  }
}

export async function updateIncidentStatus(req: AuthRequest, res: Response) {
  const { status } = req.body;
  const incidentId = req.params.id;

  if (
    typeof status !== "string" ||
    !allowedIncidentStatuses.has(status)
  ) {
    return res.status(400).json({ message: "Invalid incident status." });
  }
  if (typeof incidentId !== "string" || !incidentId) {
    return res.status(400).json({ message: "Invalid incident report ID." });
  }

  try {
    const existing = await prisma.incidentReport.findUnique({
      where: { id: incidentId },
      select: { id: true },
    });

    if (!existing) {
      return res.status(404).json({ message: "Incident report not found." });
    }

    const incident = await prisma.incidentReport.update({
      where: { id: incidentId },
      data: { status: status as IncidentStatus },
    });

    return res.status(200).json({ incident });
  } catch (error) {
    console.error("Incident status update error:", error);
    return res.status(500).json({
      message: "Unable to update incident report status.",
    });
  }
}
