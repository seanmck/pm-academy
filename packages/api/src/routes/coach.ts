import { Router } from "express";
import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { pool } from "../db.js";
import { getCoachPrompt } from "../prompts.js";
import { coachLimiter } from "../middleware/rateLimit.js";

const router = Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

router.post(
  "/coach",
  coachLimiter,
  async (req: Request, res: Response) => {
    try {
      const { messages, topic, exercise } = req.body as {
        messages: { role: string; content: string }[];
        topic?: string;
        exercise?: string;
      };

      // Validate messages
      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: "messages must be a non-empty array" });
        return;
      }
      if (messages.length > 20) {
        res
          .status(400)
          .json({ error: "Maximum 20 messages per request" });
        return;
      }
      for (const msg of messages) {
        if (
          typeof msg.content !== "string" ||
          msg.content.length > 2000
        ) {
          res.status(400).json({
            error: "Each message content must be a string of at most 2000 characters",
          });
          return;
        }
        if (msg.role !== "user" && msg.role !== "assistant") {
          res
            .status(400)
            .json({ error: "Each message role must be 'user' or 'assistant'" });
          return;
        }
      }

      // Get user's domain
      const profileResult = await pool.query(
        "SELECT domain FROM profiles WHERE user_id = $1",
        [req.userId],
      );
      const domain =
        profileResult.rows.length > 0 ? profileResult.rows[0].domain : undefined;

      const systemPrompt = getCoachPrompt(
        domain || undefined,
        topic,
        exercise,
      );

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      });

      const textBlock = response.content.find((b) => b.type === "text");
      if (!textBlock || textBlock.type !== "text") {
        res.status(500).json({ error: "No text response from AI" });
        return;
      }

      res.json({ content: textBlock.text });
    } catch (err) {
      console.error("Error in coach:", err);
      res.status(500).json({ error: "Failed to get coach response" });
    }
  },
);

export default router;
