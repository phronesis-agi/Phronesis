import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  plan: text("plan").notNull().default("free"), // "free" or "premium"
  createdAt: timestamp("created_at").defaultNow(),
});

export const aiChatbots = pgTable("ai_chatbots", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  personality: text("personality"),
  trainingData: jsonb("training_data").default([]),
  responses: jsonb("responses").default({}),
  trainingProgress: integer("training_progress").default(0),
  status: text("status").default("draft"), // "draft", "training", "active"
  lastTrained: timestamp("last_trained"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const trainingHistory = pgTable("training_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  aiId: varchar("ai_id").notNull(),
  epoch: integer("epoch"),
  accuracy: integer("accuracy"),
  loss: integer("loss"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  aiId: varchar("ai_id").notNull(),
  messages: jsonb("messages").default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertAIChatbotSchema = createInsertSchema(aiChatbots).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTrainingHistorySchema = createInsertSchema(trainingHistory).omit({
  id: true,
  timestamp: true,
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type AIChatbot = typeof aiChatbots.$inferSelect;
export type InsertAIChatbot = z.infer<typeof insertAIChatbotSchema>;

export type TrainingHistory = typeof trainingHistory.$inferSelect;
export type InsertTrainingHistory = z.infer<typeof insertTrainingHistorySchema>;

export type ChatSession = typeof chatSessions.$inferSelect;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;

// Client-side types for localStorage
export type ClientAIChatbot = {
  id: string;
  name: string;
  description: string;
  personality: string;
  trainingData: Array<{ input: string; output: string; }>;
  responses: Record<string, string>;
  trainingProgress: number;
  status: "draft" | "training" | "active";
  lastTrained: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ClientUser = {
  id: string;
  username: string;
  email: string;
  plan: "free" | "premium";
  createdAt: string;
};

export type TrainingDataEntry = {
  input: string;
  output: string;
  keywords?: string[];
};

export type ChatMessage = {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: string;
};
