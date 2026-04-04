import rateLimit from "express-rate-limit";
import type { Request } from "express";

export const coachLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 30,
  keyGenerator: (req: Request) => req.userOid || req.ip || "unknown",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many coach requests. Limit is 30 per hour. Please try again later.",
  },
});

export const personalizeLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 1 day
  max: 20,
  keyGenerator: (req: Request) => req.userOid || req.ip || "unknown",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many personalization requests. Limit is 20 per day. Please try again later.",
  },
});
