import { Router } from "express";
import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { pool } from "../db.js";
import { getSimulationPrompt, getDrillDebriefPrompt, getDrillNarrationPersonalizationPrompt } from "../prompts.js";
import { coachLimiter, personalizeLimiter } from "../middleware/rateLimit.js";
import { findScenario } from "@pm-academy/shared";
import type { CaseStudyArtifact } from "@pm-academy/shared";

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

      const scenario = findScenario(scenarioId);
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

// --- Drill-mode state persistence ---

// Load the learner's current drill state (artifacts + current scene) for a
// scenario. Returns 404 if none yet.
router.get(
  "/case-studies/drill-state/:scenarioId",
  async (req: Request, res: Response) => {
    try {
      const { scenarioId } = req.params;
      const result = await pool.query(
        `SELECT current_scene_id, artifacts, completed, debrief, updated_at
           FROM case_study_drill_state
          WHERE user_id = $1 AND scenario_id = $2`,
        [req.userId, scenarioId],
      );
      if (result.rows.length === 0) {
        res.status(404).json({ error: "No drill state for this scenario" });
        return;
      }
      const r = result.rows[0];
      res.json({
        scenarioId,
        currentSceneId: r.current_scene_id,
        artifacts: r.artifacts ?? {},
        completed: r.completed,
        debrief: r.debrief ?? undefined,
        updatedAt: r.updated_at,
      });
    } catch (err) {
      console.error("Error loading drill state:", err);
      res.status(500).json({ error: "Failed to load drill state" });
    }
  },
);

// Upsert drill state. Called by the frontend as the learner progresses.
router.put(
  "/case-studies/drill-state/:scenarioId",
  async (req: Request, res: Response) => {
    try {
      const { scenarioId } = req.params;
      const { currentSceneId, artifacts, completed } = req.body as {
        currentSceneId?: string;
        artifacts?: Record<string, CaseStudyArtifact>;
        completed?: boolean;
      };

      if (typeof currentSceneId !== "string" || !currentSceneId) {
        res.status(400).json({ error: "currentSceneId is required" });
        return;
      }
      if (!artifacts || typeof artifacts !== "object") {
        res.status(400).json({ error: "artifacts object is required" });
        return;
      }

      await pool.query(
        `INSERT INTO case_study_drill_state
           (user_id, scenario_id, current_scene_id, artifacts, completed, updated_at)
         VALUES ($1, $2, $3, $4::jsonb, $5, NOW())
         ON CONFLICT (user_id, scenario_id)
         DO UPDATE SET
           current_scene_id = EXCLUDED.current_scene_id,
           artifacts = EXCLUDED.artifacts,
           completed = EXCLUDED.completed,
           updated_at = NOW()`,
        [
          req.userId,
          scenarioId,
          currentSceneId,
          JSON.stringify(artifacts),
          !!completed,
        ],
      );

      res.json({ ok: true });
    } catch (err) {
      console.error("Error saving drill state:", err);
      res.status(500).json({ error: "Failed to save drill state" });
    }
  },
);

// Generate a bias-aware debrief for a completed drill and persist it.
router.post(
  "/case-studies/drill-debrief",
  coachLimiter,
  async (req: Request, res: Response) => {
    try {
      const { scenarioId, artifacts } = req.body as {
        scenarioId?: string;
        artifacts?: Record<string, CaseStudyArtifact>;
      };

      if (!scenarioId || !artifacts || typeof artifacts !== "object") {
        res
          .status(400)
          .json({ error: "scenarioId and artifacts are required" });
        return;
      }

      const scenario = findScenario(scenarioId);
      if (!scenario) {
        res.status(404).json({ error: "Scenario not found" });
        return;
      }
      if (scenario.mode !== "drill" || !scenario.scenes) {
        res
          .status(400)
          .json({ error: "Scenario is not a drill-mode scenario" });
        return;
      }

      // Load personalized narrations if available, so the debrief references
      // the same text the learner actually read.
      let personalizedNarrations: Record<string, string> = {};
      try {
        const pnResult = await pool.query(
          `SELECT narrations FROM case_study_personalized_narration
           WHERE user_id = $1 AND scenario_id = $2`,
          [req.userId, scenarioId],
        );
        if (pnResult.rows.length > 0) {
          personalizedNarrations = pnResult.rows[0].narrations;
        }
      } catch {
        // Non-fatal — fall back to static narration
      }

      const systemPrompt = getDrillDebriefPrompt(
        {
          title: scenario.title,
          briefing: scenario.briefing,
          competencies: scenario.competencies,
          scenes: scenario.scenes.map((s) => ({
            id: s.id,
            title: s.title,
            narration: personalizedNarrations[s.id] ?? s.narration,
            biasesTargeted: s.biasesTargeted,
            gates: s.gates.map((g) => ({
              id: g.id,
              kind: g.kind,
              prompt: g.prompt,
              options:
                g.kind === "structured-disagreement" ||
                g.kind === "decision-memo"
                  ? g.options.map((o) => ({ id: o.id, label: o.label }))
                  : undefined,
            })),
          })),
        },
        artifacts,
      );

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content:
              "Write the debrief now, following the structure in your instructions exactly.",
          },
        ],
      });

      const textBlock = response.content.find((b) => b.type === "text");
      if (!textBlock || textBlock.type !== "text") {
        res.status(500).json({ error: "No debrief from AI" });
        return;
      }

      const fullText = textBlock.text;
      const compMarker = "---COMPETENCIES---";
      const compIdx = fullText.indexOf(compMarker);
      const debriefBody =
        compIdx >= 0 ? fullText.slice(0, compIdx).trim() : fullText.trim();

      let competencies: string[] = [];
      if (compIdx >= 0) {
        const compSection = fullText.slice(compIdx + compMarker.length);
        const lines = compSection
          .split("\n")
          .map((l) => l.trim())
          .filter((l) => l.startsWith("-"));
        competencies = lines
          .map((l) => {
            const match = l.match(/^-\s*(.+?):/);
            return match ? match[1].trim() : "";
          })
          .filter(Boolean);
      }

      // Persist the debrief alongside drill state.
      await pool.query(
        `INSERT INTO case_study_drill_state
           (user_id, scenario_id, current_scene_id, artifacts, completed, debrief, updated_at)
         VALUES ($1, $2, $3, $4::jsonb, TRUE, $5, NOW())
         ON CONFLICT (user_id, scenario_id)
         DO UPDATE SET
           artifacts = EXCLUDED.artifacts,
           completed = TRUE,
           debrief = EXCLUDED.debrief,
           updated_at = NOW()`,
        [
          req.userId,
          scenarioId,
          scenario.scenes[scenario.scenes.length - 1].id,
          JSON.stringify(artifacts),
          debriefBody,
        ],
      );

      // Also mark case_study_progress complete.
      await pool.query(
        `INSERT INTO case_study_progress
           (user_id, scenario_id, tier_id, completed, competencies_demonstrated, completed_at)
         VALUES ($1, $2, $3, TRUE, $4, NOW())
         ON CONFLICT (user_id, scenario_id)
         DO UPDATE SET
           completed = TRUE,
           competencies_demonstrated = $4,
           completed_at = NOW()`,
        [req.userId, scenarioId, scenario.tierId, competencies],
      );

      res.json({ debrief: debriefBody, competencies });
    } catch (err) {
      console.error("Error generating drill debrief:", err);
      res.status(500).json({ error: "Failed to generate debrief" });
    }
  },
);

// --- Drill narration personalization ---

import { createHash } from "node:crypto";

function domainHash(domain: string): string {
  return createHash("sha256").update(domain).digest("hex");
}

// GET cached personalized narrations for a scenario
router.get(
  "/case-studies/personalized-narration/:scenarioId",
  async (req: Request, res: Response) => {
    try {
      const { scenarioId } = req.params;

      // Get user's current domain to validate cache
      const profileResult = await pool.query(
        "SELECT domain FROM profiles WHERE user_id = $1",
        [req.userId],
      );
      const domain =
        profileResult.rows.length > 0 ? profileResult.rows[0].domain : "";

      if (!domain) {
        res.status(404).json({ error: "No domain set" });
        return;
      }

      const result = await pool.query(
        `SELECT narrations FROM case_study_personalized_narration
         WHERE user_id = $1 AND scenario_id = $2 AND domain_hash = $3`,
        [req.userId, scenarioId, domainHash(domain)],
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: "No personalized narration cached" });
        return;
      }

      res.json({ narrations: result.rows[0].narrations });
    } catch (err) {
      console.error("Error fetching personalized narration:", err);
      res
        .status(500)
        .json({ error: "Failed to fetch personalized narration" });
    }
  },
);

// POST trigger narration personalization for a scenario
router.post(
  "/case-studies/personalize-narration",
  personalizeLimiter,
  async (req: Request, res: Response) => {
    try {
      const { scenarioId } = req.body as { scenarioId: string };

      if (!scenarioId) {
        res.status(400).json({ error: "scenarioId is required" });
        return;
      }

      const scenario = findScenario(scenarioId);
      if (!scenario) {
        res.status(404).json({ error: "Scenario not found" });
        return;
      }
      if (!scenario.scenes || scenario.scenes.length === 0) {
        res.status(400).json({ error: "Scenario has no scenes to personalize" });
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

      const dHash = domainHash(domain);

      // Check cache
      const cached = await pool.query(
        `SELECT narrations FROM case_study_personalized_narration
         WHERE user_id = $1 AND scenario_id = $2 AND domain_hash = $3`,
        [req.userId, scenarioId, dHash],
      );

      if (cached.rows.length > 0) {
        res.json({ narrations: cached.rows[0].narrations });
        return;
      }

      // Build scene inputs
      const sceneInputs = scenario.scenes.map((s) => ({
        sceneId: s.id,
        narration: s.narration,
      }));

      const systemPrompt = getDrillNarrationPersonalizationPrompt(
        domain,
        scenario.briefing,
        sceneInputs,
      );

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 8000,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: "Rewrite the briefing and all scene narrations for my domain now.",
          },
        ],
      });

      const textBlock = response.content.find((b) => b.type === "text");
      if (!textBlock || textBlock.type !== "text") {
        res.status(500).json({ error: "No text response from AI" });
        return;
      }

      // Parse and validate
      const rawText = textBlock.text
        .replace(/^```(?:json)?\s*\n?/i, "")
        .replace(/\n?```\s*$/i, "");
      const parsed = JSON.parse(rawText) as {
        briefing?: string;
        scenes: { sceneId: string; narration: string }[];
      };

      if (
        !parsed.scenes ||
        !Array.isArray(parsed.scenes) ||
        parsed.scenes.length !== scenario.scenes.length
      ) {
        console.error(
          `Narration personalization returned ${parsed.scenes?.length ?? 0} scenes, expected ${scenario.scenes.length}`,
        );
        res.status(500).json({ error: "Invalid personalization response" });
        return;
      }

      // Validate scene IDs match
      const expectedIds = new Set(scenario.scenes.map((s) => s.id));
      for (const scene of parsed.scenes) {
        if (!expectedIds.has(scene.sceneId)) {
          console.error(
            `Unexpected scene ID in personalized narration: ${scene.sceneId}`,
          );
          res.status(500).json({ error: "Invalid personalization response" });
          return;
        }
      }

      // Build narration map keyed by scene ID, plus briefing under a reserved key
      const narrationMap: Record<string, string> = {};
      if (parsed.briefing) {
        narrationMap["__briefing__"] = parsed.briefing;
      }
      for (const scene of parsed.scenes) {
        narrationMap[scene.sceneId] = scene.narration;
      }

      // Cache
      await pool.query(
        `INSERT INTO case_study_personalized_narration
           (user_id, scenario_id, domain_hash, narrations, created_at)
         VALUES ($1, $2, $3, $4::jsonb, NOW())
         ON CONFLICT (user_id, scenario_id)
         DO UPDATE SET domain_hash = EXCLUDED.domain_hash,
                       narrations = EXCLUDED.narrations,
                       created_at = NOW()`,
        [req.userId, scenarioId, dHash, JSON.stringify(narrationMap)],
      );

      res.json({ narrations: narrationMap });
    } catch (err) {
      console.error("Error personalizing narration:", err);
      res.status(500).json({ error: "Failed to personalize narration" });
    }
  },
);

export default router;
