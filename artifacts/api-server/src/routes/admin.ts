import { Router } from "express";
import { db } from "@workspace/db";
import { registrationsTable, careersTable, roadmapStepsTable, youtubeLinksTable, faqsTable } from "@workspace/db";
import { eq, sql, count } from "drizzle-orm";
import { AdminListRegistrationsQueryParams } from "@workspace/api-zod";
import { careerDetails } from "../seed-career-details";
import { logger } from "../lib/logger";

const router = Router();

// Admin auth middleware — simple secret header check
router.use((req, res, next) => {
  const adminKey = req.headers["x-admin-key"];
  const expectedKey = process.env.ADMIN_SECRET_KEY;
  if (!expectedKey || adminKey !== expectedKey) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  return next();
});

// GET /api/admin/registrations
router.get("/registrations", async (req, res) => {
  try {
    const query = AdminListRegistrationsQueryParams.safeParse(req.query);
    if (!query.success) {
      return res.status(400).json({ error: "Invalid query parameters" });
    }

    const { status } = query.data;

    const rows = await db
      .select({
        registration: registrationsTable,
        careerTitle: careersTable.title,
      })
      .from(registrationsTable)
      .leftJoin(careersTable, eq(registrationsTable.careerId, careersTable.id))
      .where(status ? eq(registrationsTable.status, status) : undefined)
      .orderBy(sql`${registrationsTable.createdAt} DESC`);

    const registrations = rows.map(({ registration, careerTitle }) => ({
      ...registration,
      createdAt: registration.createdAt.toISOString(),
      scheduledAt: registration.scheduledAt?.toISOString() ?? null,
      careerTitle: careerTitle ?? null,
    }));

    return res.json(registrations);
  } catch (err) {
    req.log.error({ err }, "Error listing admin registrations");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/admin/stats
router.get("/stats", async (req, res) => {
  try {
    const [totals] = await db
      .select({
        total: count(),
        pending: sql<number>`cast(sum(case when ${registrationsTable.status} = 'pending' then 1 else 0 end) as int)`,
        scheduled: sql<number>`cast(sum(case when ${registrationsTable.status} = 'scheduled' then 1 else 0 end) as int)`,
        completed: sql<number>`cast(sum(case when ${registrationsTable.status} = 'completed' then 1 else 0 end) as int)`,
        revenue: sql<number>`cast(sum(case when ${registrationsTable.paymentStatus} = 'paid' then 99 else 0 end) as float)`,
      })
      .from(registrationsTable);

    const popularRows = await db
      .select({
        title: careersTable.title,
        count: sql<number>`cast(count(*) as int)`,
      })
      .from(registrationsTable)
      .innerJoin(careersTable, eq(registrationsTable.careerId, careersTable.id))
      .groupBy(careersTable.title)
      .orderBy(sql`count(*) desc`)
      .limit(5);

    return res.json({
      totalRegistrations: totals?.total ?? 0,
      pendingRegistrations: totals?.pending ?? 0,
      scheduledRegistrations: totals?.scheduled ?? 0,
      completedRegistrations: totals?.completed ?? 0,
      totalRevenue: totals?.revenue ?? 0,
      popularCareers: popularRows,
    });
  } catch (err) {
    req.log.error({ err }, "Error getting admin stats");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/admin/reseed-careers — force-reseed career details with quality data
router.post("/reseed-careers", async (req, res) => {
  try {
    logger.info("Admin reseed requested — clearing old details and reseeding...");

    // Clear old detail tables (keep careers and registrations)
    await db.delete(faqsTable);
    await db.delete(youtubeLinksTable);
    await db.delete(roadmapStepsTable);

    const allCareers = await db.select().from(careersTable);
    let seeded = 0;

    for (const career of allCareers) {
      const detail = careerDetails[career.title];
      if (detail) {
        const steps = detail.roadmapSteps.map((s) => ({ ...s, careerId: career.id }));
        const links = detail.youtubeLinks.map((l) => ({ ...l, careerId: career.id }));
        const faqs = detail.faqs.map((f) => ({ ...f, careerId: career.id }));
        await db.insert(roadmapStepsTable).values(steps);
        await db.insert(youtubeLinksTable).values(links);
        await db.insert(faqsTable).values(faqs);
      }
      seeded++;
    }

    logger.info(`Admin reseed complete: ${seeded} careers updated`);
    return res.json({ success: true, message: `Reseeded ${seeded} careers with quality data.` });
  } catch (err) {
    logger.error({ err }, "Admin reseed failed");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
