import { Router } from "express";
import type { Request, Response } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/progress", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT lesson_id AS "lessonId", completed, quiz_score AS "quizScore", quiz_total AS "quizTotal"
       FROM progress WHERE user_id = $1`,
      [req.userId],
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching progress:", err);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

router.put("/progress/:lessonId", async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params;
    const { completed, quizScore, quizTotal } = req.body as {
      completed?: boolean;
      quizScore?: number;
      quizTotal?: number;
    };

    const result = await pool.query(
      `INSERT INTO progress (user_id, lesson_id, completed, quiz_score, quiz_total, updated_at)
       VALUES ($1, $2, COALESCE($3, FALSE), $4, $5, NOW())
       ON CONFLICT (user_id, lesson_id) DO UPDATE SET
         completed = COALESCE($3, progress.completed),
         quiz_score = COALESCE($4, progress.quiz_score),
         quiz_total = COALESCE($5, progress.quiz_total),
         updated_at = NOW()
       RETURNING lesson_id AS "lessonId", completed, quiz_score AS "quizScore", quiz_total AS "quizTotal"`,
      [req.userId, lessonId, completed ?? null, quizScore ?? null, quizTotal ?? null],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating progress:", err);
    res.status(500).json({ error: "Failed to update progress" });
  }
});

export default router;
