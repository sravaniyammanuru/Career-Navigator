import { Router } from "express";
import { db } from "@workspace/db";
import { registrationsTable, careersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateRegistrationBody,
  UpdateRegistrationStatusParams,
  UpdateRegistrationStatusBody,
} from "@workspace/api-zod";

const router = Router();

// POST /api/registrations
router.post("/", async (req, res) => {
  try {
    const body = CreateRegistrationBody.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid registration data", details: body.error.issues });
    }

    const { name, email, phone, grade, query, careerId, paymentId } = body.data;

    // Sanitize inputs
    const sanitized = {
      name: name.trim().slice(0, 200),
      email: email.trim().toLowerCase().slice(0, 300),
      phone: phone.trim().replace(/[^0-9+\-\s]/g, "").slice(0, 20),
      grade: grade.trim().slice(0, 100),
      query: query.trim().slice(0, 2000),
      careerId: careerId ?? null,
      paymentId: paymentId ?? null,
      paymentStatus: paymentId ? ("paid" as const) : ("pending" as const),
      status: "pending" as const,
    };

    const [registration] = await db
      .insert(registrationsTable)
      .values(sanitized)
      .returning();

    return res.status(201).json({
      ...registration,
      createdAt: registration.createdAt.toISOString(),
      scheduledAt: registration.scheduledAt?.toISOString() ?? null,
      careerTitle: null,
    });
  } catch (err) {
    req.log.error({ err }, "Error creating registration");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// PATCH /api/registrations/:id/status
router.patch("/:id/status", async (req, res) => {
  try {
    const params = UpdateRegistrationStatusParams.safeParse({ id: Number(req.params.id) });
    if (!params.success) {
      return res.status(400).json({ error: "Invalid registration ID" });
    }

    const body = UpdateRegistrationStatusBody.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid update data" });
    }

    const { status, scheduledAt, adminNotes } = body.data;

    const [updated] = await db
      .update(registrationsTable)
      .set({
        status,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        adminNotes: adminNotes?.trim().slice(0, 2000) ?? null,
      })
      .where(eq(registrationsTable.id, params.data.id))
      .returning();

    if (!updated) {
      return res.status(404).json({ error: "Registration not found" });
    }

    return res.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
      scheduledAt: updated.scheduledAt?.toISOString() ?? null,
      careerTitle: null,
    });
  } catch (err) {
    req.log.error({ err }, "Error updating registration");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
