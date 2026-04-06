import { Router } from "express";
import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { COURSE_DATA } from "@pm-academy/shared";
import type { Lesson } from "@pm-academy/shared";
import { pool } from "../db.js";
import { getPersonalizationPrompt } from "../prompts.js";
import { personalizeLimiter } from "../middleware/rateLimit.js";

const router = Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function findLesson(lessonId: string): Lesson | undefined {
  for (const mod of COURSE_DATA) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) return lesson;
  }
  return undefined;
}

// GET /personalized — fetch all personalized content for the user
router.get("/personalized", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT lesson_id AS "lessonId", content, exercise
       FROM personalized_content WHERE user_id = $1`,
      [req.userId],
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching personalized content:", err);
    res.status(500).json({ error: "Failed to fetch personalized content" });
  }
});

// POST /personalized — trigger AI personalization for one lesson
router.post(
  "/personalized",
  personalizeLimiter,
  async (req: Request, res: Response) => {
    try {
      const { lessonId } = req.body as { lessonId: string };

      // Validate lesson exists
      const lesson = findLesson(lessonId);
      if (!lesson) {
        res.status(400).json({ error: "Invalid lessonId" });
        return;
      }

      // Get user's domain
      const profileResult = await pool.query(
        "SELECT domain FROM profiles WHERE user_id = $1",
        [req.userId],
      );
      const domain =
        profileResult.rows.length > 0 ? profileResult.rows[0].domain : "";

      if (!domain) {
        res
          .status(400)
          .json({ error: "Please set your domain in your profile first" });
        return;
      }

      // Call Anthropic
      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: getPersonalizationPrompt(domain),
        messages: [
          {
            role: "user",
            content: `Lesson title: ${lesson.title}\n\nContent:\n${lesson.content}\n\nExercise:\n${lesson.exercise}`,
          },
        ],
      });

      const textBlock = message.content.find((b) => b.type === "text");
      if (!textBlock || textBlock.type !== "text") {
        res.status(500).json({ error: "No text response from AI" });
        return;
      }

      const parsed = JSON.parse(textBlock.text) as {
        content: string;
        exercise: string;
      };

      // Save to database
      await pool.query(
        `INSERT INTO personalized_content (user_id, lesson_id, content, exercise, created_at)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (user_id, lesson_id) DO UPDATE SET content = $3, exercise = $4, created_at = NOW()`,
        [req.userId, lessonId, parsed.content, parsed.exercise],
      );

      res.json({ content: parsed.content, exercise: parsed.exercise });
    } catch (err) {
      console.error("Error personalizing content:", err);
      res.status(500).json({ error: "Failed to personalize content" });
    }
  },
);

export default router;
