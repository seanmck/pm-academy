import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";
import {
  getEnabledAuthProviders,
  isAuthProviderEnabled,
} from "../authProviders.js";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

const authDisabled = process.env.AUTH_DISABLED === "true";
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const enabledAuthProviders = getEnabledAuthProviders();

// Dev-mode bypass: skip JWT validation and use a fixed local user
async function devAuthMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  const devProviderId = "local-dev-user";
  const result = await pool.query(
    `INSERT INTO users (provider, provider_id, email, display_name)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (provider, provider_id) DO UPDATE SET email = $3, display_name = $4
     RETURNING id`,
    ["microsoft", devProviderId, "dev@localhost", "Local Developer"],
  );
  req.userId = result.rows[0].id;
  next();
}

// Production: validate app-issued JWT
function appJwtMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid authorization header" });
    return;
  }

  const token = authHeader.slice(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
    const provider = decoded.provider;
    if (
      typeof provider !== "string" ||
      !isAuthProviderEnabled(provider, enabledAuthProviders)
    ) {
      res.status(403).json({ error: "Authentication provider is not allowed" });
      return;
    }

    req.userId = decoded.userId as string;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

export const authMiddleware = authDisabled
  ? devAuthMiddleware
  : appJwtMiddleware;
