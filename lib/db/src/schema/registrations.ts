import { pgTable, serial, text, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { careersTable } from "./careers";

export const registrationStatusEnum = pgEnum("registration_status", ["pending", "scheduled", "completed", "cancelled"]);
export const paymentStatusEnum = pgEnum("payment_status", ["pending", "paid", "failed"]);

export const registrationsTable = pgTable("registrations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  grade: text("grade").notNull(),
  query: text("query").notNull(),
  careerId: integer("career_id").references(() => careersTable.id, { onDelete: "set null" }),
  status: registrationStatusEnum("status").notNull().default("pending"),
  paymentId: text("payment_id"),
  paymentStatus: paymentStatusEnum("payment_status").notNull().default("pending"),
  scheduledAt: timestamp("scheduled_at"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrationsTable).omit({ id: true, createdAt: true });
export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
