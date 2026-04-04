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
  const clientId = process.env.AZURE_CLIENT_ID!;

  const jwksClient = jwksRsa({
    jwksUri: "https://login.microsoftonline.com/common/discovery/v2.0/keys",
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
            audience: clientId,
            algorithms: ["RS256"],
          },
          (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded as jwt.JwtPayload);
          },
        );
      });

      // Validate issuer: accept any Entra tenant or consumer accounts
      const issuer = decoded.iss as string;
      const tid = decoded.tid as string | undefined;
      const expectedIssuer = tid
        ? `https://login.microsoftonline.com/${tid}/v2.0`
        : "https://login.microsoftonline.com/9188040d-6c67-4c5b-b112-36a304b66dad/v2.0";
      if (issuer !== expectedIssuer) {
        res.status(401).json({ error: "Invalid token issuer" });
        return;
      }

      // Use sub as the stable user identifier (oid may be absent for consumer accounts)
      const userIdentifier = (decoded.oid as string) || (decoded.sub as string);
      const email = (decoded.preferred_username as string) || null;
      const displayName = (decoded.name as string) || null;

      const result = await pool.query(
        `INSERT INTO users (entra_oid, email, display_name)
         VALUES ($1, $2, $3)
         ON CONFLICT (entra_oid) DO UPDATE SET email = $2, display_name = $3
         RETURNING id`,
        [userIdentifier, email, displayName],
      );

      req.userId = result.rows[0].id;
      req.userOid = userIdentifier;
      next();
    } catch {
      res.status(401).json({ error: "Invalid or expired token" });
    }
  };
}

export const authMiddleware = authDisabled
  ? devAuthMiddleware
  : createEntraAuthMiddleware();
