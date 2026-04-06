import { Router } from "express";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import jwksRsa from "jwks-rsa";
import { pool } from "../db.js";

const router = Router();

function getJwtSecret(): string {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }

  if (process.env.NODE_ENV === "development") {
    return "dev-secret-change-me";
  }

  throw new Error(
    "JWT_SECRET must be set when NODE_ENV is not 'development'",
  );
}

const JWT_SECRET = getJwtSecret();
const JWT_EXPIRY = "7d";

const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;

// --- Entra ID JWKS setup (moved from middleware/auth.ts) ---

const AZURE_CLIENT_ID = process.env.AZURE_CLIENT_ID;

const jwksClient = jwksRsa({
  jwksUri:
    "https://login.microsoftonline.com/consumers/discovery/v2.0/keys",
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

// --- Helpers ---

function signAppToken(userId: string, provider: string): string {
  return jwt.sign({ userId, provider }, JWT_SECRET, {
    expiresIn: JWT_EXPIRY,
  });
}

async function upsertUser(
  provider: string,
  providerId: string,
  email: string | null,
  displayName: string | null,
): Promise<{ id: string; email: string | null; displayName: string | null; provider: string }> {
  const result = await pool.query(
    `INSERT INTO users (provider, provider_id, email, display_name)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (provider, provider_id) DO UPDATE SET email = $3, display_name = $4
     RETURNING id, email, display_name`,
    [provider, providerId, email, displayName],
  );
  const row = result.rows[0];
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    provider,
  };
}

// --- POST /auth/microsoft ---

router.post("/microsoft", async (req: Request, res: Response) => {
  try {
    const { token } = req.body as { token: string };
    if (!token) {
      res.status(400).json({ error: "token is required" });
      return;
    }

    if (!AZURE_CLIENT_ID) {
      res.status(500).json({ error: "AZURE_CLIENT_ID not configured" });
      return;
    }

    // Validate the Entra ID JWT
    const decoded = await new Promise<jwt.JwtPayload>((resolve, reject) => {
      jwt.verify(
        token,
        getSigningKey,
        {
          audience: AZURE_CLIENT_ID,
          algorithms: ["RS256"],
        },
        (err, decoded) => {
          if (err) reject(err);
          else resolve(decoded as jwt.JwtPayload);
        },
      );
    });

    // Validate issuer
    const issuer = decoded.iss as string;
    const expectedIssuer =
      "https://login.microsoftonline.com/9188040d-6c67-4c5b-b112-36a304b66dad/v2.0";
    if (issuer !== expectedIssuer) {
      res.status(401).json({ error: "Invalid token issuer" });
      return;
    }

    const providerId =
      (decoded.oid as string) || (decoded.sub as string);
    const email = (decoded.preferred_username as string) || null;
    const displayName = (decoded.name as string) || null;

    const user = await upsertUser("microsoft", providerId, email, displayName);
    const appToken = signAppToken(user.id, "microsoft");

    res.json({ token: appToken, user });
  } catch (err) {
    console.error("Microsoft auth error:", err);
    res.status(401).json({ error: "Invalid or expired Microsoft token" });
  }
});

// --- POST /auth/github ---

router.post("/github", async (req: Request, res: Response) => {
  try {
    const { code } = req.body as { code: string };
    if (!code) {
      res.status(400).json({ error: "code is required" });
      return;
    }

    if (!GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET) {
      res.status(500).json({ error: "GitHub OAuth not configured" });
      return;
    }

    // Exchange code for access token
    const tokenRes = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: GITHUB_CLIENT_ID,
          client_secret: GITHUB_CLIENT_SECRET,
          code,
        }),
      },
    );

    const tokenData = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (tokenData.error || !tokenData.access_token) {
      res.status(401).json({
        error: tokenData.error_description || "Failed to exchange GitHub code",
      });
      return;
    }

    const ghToken = tokenData.access_token;

    // Fetch user info from GitHub
    const [userRes, emailsRes] = await Promise.all([
      fetch("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${ghToken}`, Accept: "application/json" },
      }),
      fetch("https://api.github.com/user/emails", {
        headers: { Authorization: `Bearer ${ghToken}`, Accept: "application/json" },
      }),
    ]);

    const ghUser = (await userRes.json()) as {
      id: number;
      login: string;
      name: string | null;
    };

    let email: string | null = null;
    try {
      const emails = (await emailsRes.json()) as Array<{
        email: string;
        primary: boolean;
        verified: boolean;
      }>;
      const primary = emails.find((e) => e.primary && e.verified);
      email = primary?.email || emails[0]?.email || null;
    } catch {
      // Email scope may not be granted
    }

    const providerId = String(ghUser.id);
    const displayName = ghUser.name || ghUser.login;

    const user = await upsertUser("github", providerId, email, displayName);
    const appToken = signAppToken(user.id, "github");

    res.json({ token: appToken, user });
  } catch (err) {
    console.error("GitHub auth error:", err);
    res.status(500).json({ error: "Failed to authenticate with GitHub" });
  }
});

export default router;
