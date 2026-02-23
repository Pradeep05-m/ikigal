import { pgTable, text, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// JSON schema for the AI response
export const ikigaiResponseSchema = z.object({
  passion_themes: z.array(z.string()),
  strengths: z.array(z.string()),
  values: z.array(z.string()),
  personality_traits: z.array(z.string()),
  problems_they_care_about: z.array(z.string()),
  ikigai_mapping: z.object({
    what_you_love: z.array(z.string()),
    what_you_are_good_at: z.array(z.string()),
    what_the_world_needs: z.array(z.string()),
    possible_career_paths: z.array(z.object({
      title: z.string(),
      why_it_matches: z.string(),
      skills_required: z.array(z.string()),
      future_growth_outlook: z.string(),
    }))
  }),
  encouragement_message: z.string(),
});

export type IkigaiResponse = z.infer<typeof ikigaiResponseSchema>;

export const reflections = pgTable("reflections", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  result: jsonb("result").$type<IkigaiResponse>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertReflectionSchema = createInsertSchema(reflections).pick({
  content: true,
});

export type InsertReflection = z.infer<typeof insertReflectionSchema>;
export type Reflection = typeof reflections.$inferSelect;
