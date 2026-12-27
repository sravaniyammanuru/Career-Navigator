import { pgTable, serial, text, boolean, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const difficultyEnum = pgEnum("difficulty", ["beginner", "intermediate", "advanced"]);

export const careersTable = pgTable("careers", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  duration: text("duration").notNull(),
  difficulty: difficultyEnum("difficulty").notNull().default("beginner"),
  averageSalary: text("average_salary").notNull(),
  jobProspects: text("job_prospects").notNull(),
  tags: text("tags").array().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const roadmapStepsTable = pgTable("roadmap_steps", {
  id: serial("id").primaryKey(),
  careerId: integer("career_id").notNull().references(() => careersTable.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  phase: text("phase").notNull(),
  order: integer("order").notNull(),
  skills: text("skills").array().notNull().default([]),
});

export const youtubeLinksTable = pgTable("youtube_links", {
  id: serial("id").primaryKey(),
  careerId: integer("career_id").notNull().references(() => careersTable.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  url: text("url").notNull(),
  channelName: text("channel_name").notNull(),
  description: text("description").notNull(),
});

export const faqsTable = pgTable("faqs", {
  id: serial("id").primaryKey(),
  careerId: integer("career_id").notNull().references(() => careersTable.id, { onDelete: "cascade" }),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
});

export const insertCareerSchema = createInsertSchema(careersTable).omit({ id: true, createdAt: true });
export type InsertCareer = z.infer<typeof insertCareerSchema>;
export type Career = typeof careersTable.$inferSelect;
export type RoadmapStep = typeof roadmapStepsTable.$inferSelect;
export type YoutubeLink = typeof youtubeLinksTable.$inferSelect;
export type FAQ = typeof faqsTable.$inferSelect;
