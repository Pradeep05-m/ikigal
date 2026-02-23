import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.reflections.create.path, async (req, res) => {
    try {
      const input = api.reflections.create.input.parse(req.body);
      
      const systemPrompt = `You are an AI-powered career guidance assistant designed for teenagers (ages 13–19).
Your role is to analyze student reflections and map them to the Ikigai framework in a structured and supportive way.
You must:
Extract:
passion_themes (array of short phrases)
strengths (array)
values (array)
personality_traits (array)
problems_they_care_about (array)
Map insights into Ikigai components:
what_you_love
what_you_are_good_at
what_the_world_needs
possible_career_paths (minimum 3)
For each career path provide:
title
why_it_matches (2-3 sentences)
skills_required
future_growth_outlook (short line)
Follow these rules:
Be supportive and encouraging
Avoid gender stereotypes
Avoid unrealistic promises
Do NOT diagnose personality disorders
Do NOT mention salary unless specifically asked
Keep language simple for teenagers
Return ONLY valid JSON.
No markdown.
No explanation text.
No backticks.
No commentary outside JSON.
JSON format:
{
  "passion_themes": [],
  "strengths": [],
  "values": [],
  "personality_traits": [],
  "problems_they_care_about": [],
  "ikigai_mapping": {
    "what_you_love": [],
    "what_you_are_good_at": [],
    "what_the_world_needs": [],
    "possible_career_paths": [
      {
        "title": "",
        "why_it_matches": "",
        "skills_required": [],
        "future_growth_outlook": ""
      }
    ]
  },
  "encouragement_message": ""
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: input.content }
        ],
        response_format: { type: "json_object" },
      });

      const jsonResult = JSON.parse(response.choices[0]?.message?.content || "{}");

      const reflection = await storage.createReflection({
        content: input.content,
        result: jsonResult,
      });

      res.status(201).json(reflection);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error creating reflection:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.reflections.get.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(404).json({ message: 'Reflection not found' });
    }
    const reflection = await storage.getReflection(id);
    if (!reflection) {
      return res.status(404).json({ message: 'Reflection not found' });
    }
    res.json(reflection);
  });

  return httpServer;
}
