import { Router } from "express";
import { db } from "@workspace/db";
import {
  careersTable,
  roadmapStepsTable,
  youtubeLinksTable,
  faqsTable,
} from "@workspace/db";
import { eq, ilike, or, sql } from "drizzle-orm";
import { ListCareersQueryParams, GetCareerParams } from "@workspace/api-zod";

const router = Router();

// GET /api/careers
router.get("/", async (req, res) => {
  try {
    const query = ListCareersQueryParams.safeParse(req.query);
    if (!query.success) {
      return res.status(400).json({ error: "Invalid query parameters" });
    }
    const { category, search } = query.data;

    let conditions: ReturnType<typeof ilike>[] = [];

    const rows = await db
      .select()
      .from(careersTable)
      .where(
        category && search
          ? sql`${careersTable.category} = ${category} AND (${ilike(careersTable.title, `%${search}%`)} OR ${ilike(careersTable.description, `%${search}%`)})`
          : category
            ? sql`${careersTable.category} = ${category}`
            : search
              ? or(
                  ilike(careersTable.title, `%${search}%`),
                  ilike(careersTable.description, `%${search}%`),
                )
              : undefined,
      )
      .orderBy(careersTable.featured, careersTable.title);

    const careers = rows.map((c) => ({
      ...c,
      createdAt: c.createdAt.toISOString(),
    }));

    return res.json(careers);
  } catch (err) {
    req.log.error({ err }, "Error listing careers");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/careers/categories
router.get("/categories", async (req, res) => {
  try {
    const rows = await db
      .select({
        name: careersTable.category,
        count: sql<number>`cast(count(*) as int)`,
      })
      .from(careersTable)
      .groupBy(careersTable.category)
      .orderBy(careersTable.category);

    const categoryIcons: Record<string, string> = {
      Technology: "💻",
      Medical: "🏥",
      Engineering: "⚙️",
      Commerce: "💼",
      Arts: "🎨",
      Law: "⚖️",
      Science: "🔬",
      Management: "📊",
      Design: "✏️",
      Education: "📚",
      Government: "🏛️",
      Media: "📽️",
    };

    const categories = rows.map((r) => ({
      name: r.name,
      count: r.count,
      icon: categoryIcons[r.name] ?? "📁",
    }));

    return res.json(categories);
  } catch (err) {
    req.log.error({ err }, "Error listing categories");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/careers/featured
router.get("/featured", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(careersTable)
      .where(eq(careersTable.featured, true))
      .limit(6);

    const careers = rows.map((c) => ({
      ...c,
      createdAt: c.createdAt.toISOString(),
    }));

    return res.json(careers);
  } catch (err) {
    req.log.error({ err }, "Error listing featured careers");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/careers/:id
router.get("/:id", async (req, res) => {
  try {
    const params = GetCareerParams.safeParse({ id: Number(req.params.id) });
    if (!params.success) {
      return res.status(400).json({ error: "Invalid career ID" });
    }
    const { id } = params.data;

    const [career] = await db
      .select()
      .from(careersTable)
      .where(eq(careersTable.id, id))
      .limit(1);

    if (!career) {
      return res.status(404).json({ error: "Career not found" });
    }

    const [steps, links, faqs] = await Promise.all([
      db
        .select()
        .from(roadmapStepsTable)
        .where(eq(roadmapStepsTable.careerId, id))
        .orderBy(roadmapStepsTable.order),
      db
        .select()
        .from(youtubeLinksTable)
        .where(eq(youtubeLinksTable.careerId, id)),
      db.select().from(faqsTable).where(eq(faqsTable.careerId, id)),
    ]);

    return res.json({
      ...career,
      createdAt: career.createdAt.toISOString(),
      roadmapSteps: steps,
      youtubeLinks: links,
      faqs,
    });
  } catch (err) {
    req.log.error({ err }, "Error getting career");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
