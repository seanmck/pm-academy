import { Router } from "express";
import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { findCourse, findLesson } from "@pm-academy/shared";
import { pool } from "../db.js";
import { getPersonalizationPrompt } from "../prompts.js";
import { personalizeLimiter } from "../middleware/rateLimit.js";

const router = Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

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

      // Gate by course tailoring policy
      const courseId = lessonId.split(":")[0];
      const course = findCourse(courseId);
      if (!course || !course.supportsTailoring) {
        res
          .status(400)
          .json({ error: "This course does not support tailoring" });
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

      // Check if already cached
      const cached = await pool.query(
        `SELECT content, exercise FROM personalized_content
         WHERE user_id = $1 AND lesson_id = $2`,
        [req.userId, lessonId],
      );
      if (cached.rows.length > 0) {
        res.json({ content: cached.rows[0].content, exercise: cached.rows[0].exercise });
        return;
      }

      // Call Anthropic with a tool that forces structured output
      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: getPersonalizationPrompt(domain),
        tools: [
          {
            name: "submit_personalized_content",
            description:
              "Submit the rewritten lesson content and exercise tailored to the user's domain.",
            input_schema: {
              type: "object",
              properties: {
                content: {
                  type: "string",
                  description:
                    "The rewritten lesson content in markdown, tailored to the user's domain.",
                },
                exercise: {
                  type: "string",
                  description:
                    "The rewritten exercise tailored to the user's domain.",
                },
              },
              required: ["content", "exercise"],
            },
          },
        ],
        tool_choice: { type: "tool", name: "submit_personalized_content" },
        messages: [
          {
            role: "user",
            content: `Lesson title: ${lesson.title}\n\nContent:\n${lesson.content}\n\nExercise:\n${lesson.exercise}`,
          },
        ],
      });

      const toolUse = message.content.find((b) => b.type === "tool_use");
      if (!toolUse || toolUse.type !== "tool_use") {
        console.error(
          "Expected tool_use response for",
          lessonId,
          "stop_reason:",
          message.stop_reason,
          "content blocks:",
          message.content.map((b) => b.type),
        );
        res.status(500).json({ error: "Unexpected AI response shape" });
        return;
      }

      const input = toolUse.input as { content?: unknown; exercise?: unknown };
      if (typeof input.content !== "string" || typeof input.exercise !== "string") {
        console.error(
          "Tool input missing required fields for",
          lessonId,
          "input keys:",
          Object.keys(input ?? {}),
        );
        res.status(500).json({ error: "AI response missing required fields" });
        return;
      }
      const parsed = { content: input.content, exercise: input.exercise };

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
