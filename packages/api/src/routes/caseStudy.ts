import { Router } from "express";
import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { pool } from "../db.js";
import { getSimulationPrompt } from "../prompts.js";
import { coachLimiter } from "../middleware/rateLimit.js";
import { CASE_STUDY_TIERS } from "@pm-academy/shared";

const router = Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Get all case study progress for the user
router.get("/case-studies/progress", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT scenario_id, tier_id, completed, competencies_demonstrated, completed_at FROM case_study_progress WHERE user_id = $1",
      [req.userId],
    );
    const entries = result.rows.map((r) => ({
      scenarioId: r.scenario_id,
      tierId: r.tier_id,
      completed: r.completed,
      competenciesDemonstrated: r.competencies_demonstrated || [],
      completedAt: r.completed_at,
    }));
    res.json(entries);
  } catch (err) {
    console.error("Error fetching case study progress:", err);
    res.status(500).json({ error: "Failed to fetch case study progress" });
  }
});

// Save case study completion
router.put(
  "/case-studies/progress/:scenarioId",
  async (req: Request, res: Response) => {
    try {
      const { scenarioId } = req.params;
      const { tierId, competencies } = req.body as {
        tierId: string;
        competencies: string[];
      };

      if (!tierId || !Array.isArray(competencies)) {
        res
          .status(400)
          .json({ error: "tierId and competencies array are required" });
        return;
      }

      await pool.query(
        `INSERT INTO case_study_progress (user_id, scenario_id, tier_id, completed, competencies_demonstrated, completed_at)
         VALUES ($1, $2, $3, TRUE, $4, NOW())
         ON CONFLICT (user_id, scenario_id)
         DO UPDATE SET completed = TRUE, competencies_demonstrated = $4, completed_at = NOW()`,
        [req.userId, scenarioId, tierId, competencies],
      );

      res.json({
        scenarioId,
        tierId,
        completed: true,
        competenciesDemonstrated: competencies,
      });
    } catch (err) {
      console.error("Error saving case study progress:", err);
      res.status(500).json({ error: "Failed to save case study progress" });
    }
  },
);

// Run a simulation turn
router.post(
  "/case-studies/simulate",
  coachLimiter,
  async (req: Request, res: Response) => {
    try {
      const { scenarioId, messages } = req.body as {
        scenarioId: string;
        messages: { role: string; content: string }[];
      };

      if (!scenarioId || !Array.isArray(messages)) {
        res
          .status(400)
          .json({ error: "scenarioId and messages are required" });
        return;
      }

      if (messages.length > 20) {
        res
          .status(400)
          .json({ error: "Maximum 10 user turns per simulation" });
        return;
      }

      for (const msg of messages) {
        if (typeof msg.content !== "string" || msg.content.length > 3000) {
          res.status(400).json({
            error:
              "Each message content must be a string of at most 3000 characters",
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

      // Find the scenario
      let scenario = null;
      for (const tier of CASE_STUDY_TIERS) {
        scenario = tier.scenarios.find((s) => s.id === scenarioId) ?? null;
        if (scenario) break;
      }
      if (!scenario) {
        res.status(404).json({ error: "Scenario not found" });
        return;
      }

      // Get user's domain for personalization
      const profileResult = await pool.query(
        "SELECT domain FROM profiles WHERE user_id = $1",
        [req.userId],
      );
      const domain =
        profileResult.rows.length > 0
          ? profileResult.rows[0].domain
          : undefined;

      const systemPrompt = getSimulationPrompt(
        scenario.title,
        scenario.briefing,
        scenario.stakeholders,
        scenario.competencies,
        domain || undefined,
      );

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1500,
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

      const fullText = textBlock.text;
      const isDebrief = fullText.includes("---DEBRIEF---");

      // Parse competencies from debrief
      let competencies: string[] = [];
      if (isDebrief && fullText.includes("---COMPETENCIES---")) {
        const compSection = fullText.split("---COMPETENCIES---")[1];
        if (compSection) {
          const lines = compSection
            .trim()
            .split("\n")
            .filter((l) => l.trim().startsWith("-"));
          competencies = lines.map((l) => {
            const match = l.match(/^-\s*(.+?):/);
            return match ? match[1].trim() : l.replace(/^-\s*/, "").trim();
          });
        }
      }

      res.json({
        content: fullText,
        isDebrief,
        competencies,
      });
    } catch (err) {
      console.error("Error in simulation:", err);
      res.status(500).json({ error: "Failed to get simulation response" });
    }
  },
);

export default router;
