import { db } from "./db";
import {
  reflections,
  type InsertReflection,
  type Reflection,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createReflection(reflection: InsertReflection & { result: any }): Promise<Reflection>;
  getReflection(id: number): Promise<Reflection | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createReflection(reflection: InsertReflection & { result: any }): Promise<Reflection> {
    const [created] = await db.insert(reflections).values(reflection).returning();
    return created;
  }

  async getReflection(id: number): Promise<Reflection | undefined> {
    const [reflection] = await db.select().from(reflections).where(eq(reflections.id, id));
    return reflection;
  }
}

export const storage = new DatabaseStorage();
