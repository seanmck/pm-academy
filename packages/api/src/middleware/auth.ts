import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import jwksRsa from "jwks-rsa";
import { pool } from "../db.js";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userOid?: string;
    }
  }
}

const authDisabled = process.env.AUTH_DISABLED === "true";

// Dev-mode bypass: skip JWT validation and use a fixed local user
async function devAuthMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  const devOid = "local-dev-user";
  const result = await pool.query(
    `INSERT INTO users (entra_oid, email, display_name)
     VALUES ($1, $2, $3)
     ON CONFLICT (entra_oid) DO UPDATE SET email = $2, display_name = $3
     RETURNING id`,
    [devOid, "dev@localhost", "Local Developer"],
  );
  req.userId = result.rows[0].id;
  req.userOid = devOid;
  next();
}

// Production: validate Entra ID JWT
function createEntraAuthMiddleware() {
  const tenantId = process.env.AZURE_TENANT_ID!;
  const clientId = process.env.AZURE_CLIENT_ID!;

  const jwksClient = jwksRsa({
    jwksUri: `https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`,
    cache: true,
    rateLimit: true,
  });

  function getSigningKey(
    header: jwt.JwtHeader,
    callback: (err: Error | null, key?: string) => void,
  ): void {
    jwksClient.getSigningKey(header.kid, (err, key) => {
      if (err) {
        callback(err);
        return;
      }
      const signingKey = key?.getPublicKey();
      callback(null, signingKey);
    });
  }

  return async function entraAuthMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      res.status(401).json({ error: "Missing or invalid authorization header" });
      return;
    }

    const token = authHeader.slice(7);

    try {
      const decoded = await new Promise<jwt.JwtPayload>((resolve, reject) => {
        jwt.verify(
          token,
          getSigningKey,
          {
            issuer: `https://login.microsoftonline.com/${tenantId}/v2.0`,
            audience: clientId,
            algorithms: ["RS256"],
          },
          (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded as jwt.JwtPayload);
          },
        );
      });

      const oid = decoded.oid as string;
      const email = (decoded.preferred_username as string) || null;
      const displayName = (decoded.name as string) || null;

      const result = await pool.query(
        `INSERT INTO users (entra_oid, email, display_name)
         VALUES ($1, $2, $3)
         ON CONFLICT (entra_oid) DO UPDATE SET email = $2, display_name = $3
         RETURNING id`,
        [oid, email, displayName],
      );

      req.userId = result.rows[0].id;
      req.userOid = oid;
      next();
    } catch {
      res.status(401).json({ error: "Invalid or expired token" });
    }
  };
}

export const authMiddleware = authDisabled
  ? devAuthMiddleware
  : createEntraAuthMiddleware();
