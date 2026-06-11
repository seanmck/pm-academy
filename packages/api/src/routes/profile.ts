import { Router } from "express";
import type { Request, Response } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/profile", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT domain FROM profiles WHERE user_id = $1",
      [req.userId],
    );
    if (result.rows.length === 0) {
      res.json({ domain: null });
      return;
    }
    res.json({ domain: result.rows[0].domain });
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

router.put("/profile", async (req: Request, res: Response) => {
  try {
    const { domain } = req.body as { domain: string };
    if (typeof domain !== "string") {
      res.status(400).json({ error: "domain must be a string" });
      return;
    }

    // Check if domain changed
    const existing = await pool.query(
      "SELECT domain FROM profiles WHERE user_id = $1",
      [req.userId],
    );
    const oldDomain = existing.rows.length > 0 ? existing.rows[0].domain : null;

    // Upsert profile
    await pool.query(
      `INSERT INTO profiles (user_id, domain, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (user_id) DO UPDATE SET domain = $2, updated_at = NOW()`,
      [req.userId, domain],
    );

    // If domain changed, delete personalized content
    if (oldDomain !== null && oldDomain !== domain) {
      await pool.query(
        "DELETE FROM personalized_content WHERE user_id = $1",
        [req.userId],
      );
      await pool.query(
        "DELETE FROM case_study_personalized_narration WHERE user_id = $1",
        [req.userId],
      );
    }

    res.json({ domain });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

export default router;
