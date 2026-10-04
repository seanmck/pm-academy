export interface GitHubConfig {
  clientId: string | undefined;
  clientSecret: string | undefined;
  webBaseUrl: string;
  apiBaseUrl: string;
  allowedOrganization: string | undefined;
}

export interface GitHubIdentity {
  id: number;
  login: string;
  name: string | null;
}

type Environment = Record<string, string | undefined>;
type FetchImplementation = typeof fetch;

export class GitHubAccessError extends Error {
  constructor(
    message: string,
    readonly status: 403 | 502,
  ) {
    super(message);
    this.name = "GitHubAccessError";
  }
}

function normalizeBaseUrl(value: string): string {
  return value.replace(/\/+$/, "");
}

export function getGitHubConfig(
  env: Environment = process.env,
): GitHubConfig {
  return {
    clientId: env.GITHUB_CLIENT_ID,
    clientSecret: env.GITHUB_CLIENT_SECRET,
    webBaseUrl: normalizeBaseUrl(
      env.GITHUB_WEB_URL || "https://github.com",
    ),
    apiBaseUrl: normalizeBaseUrl(
      env.GITHUB_API_URL || "https://api.github.com",
    ),
    allowedOrganization: env.GITHUB_ALLOWED_ORGANIZATION?.trim() || undefined,
  };
}

export function getGitHubProvider(config: GitHubConfig): string {
  const hostname = new URL(config.webBaseUrl).hostname.toLowerCase();
  return hostname === "github.com" ? "github" : `github:${hostname}`;
}

export async function exchangeGitHubCode(
  config: GitHubConfig,
  code: string,
  fetchImplementation: FetchImplementation = fetch,
): Promise<string> {
  if (!config.clientId || !config.clientSecret) {
    throw new Error("GitHub OAuth not configured");
  }

  const response = await fetchImplementation(
    `${config.webBaseUrl}/login/oauth/access_token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        code,
      }),
    },
  );

  const data = (await response.json()) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };

  if (!response.ok) {
    throw new GitHubAccessError(
      "GitHub token exchange is unavailable",
      502,
    );
  }

  if (data.error || !data.access_token) {
    throw new GitHubAccessError(
      data.error_description || "Failed to exchange GitHub code",
      403,
    );
  }

  return data.access_token;
}

export async function fetchGitHubIdentity(
  config: GitHubConfig,
  token: string,
  fetchImplementation: FetchImplementation = fetch,
): Promise<GitHubIdentity> {
  const response = await fetchImplementation(`${config.apiBaseUrl}/user`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new GitHubAccessError(
      "Failed to retrieve the authenticated GitHub user",
      502,
    );
  }

  const identity = (await response.json()) as Partial<GitHubIdentity>;
  if (
    typeof identity.id !== "number" ||
    typeof identity.login !== "string"
  ) {
    throw new GitHubAccessError(
      "GitHub returned an invalid user profile",
      502,
    );
  }

  return {
    id: identity.id,
    login: identity.login,
    name: typeof identity.name === "string" ? identity.name : null,
  };
}

export async function requireGitHubOrganizationAccess(
  config: GitHubConfig,
  token: string,
  fetchImplementation: FetchImplementation = fetch,
): Promise<void> {
  if (!config.allowedOrganization) {
    return;
  }

  const organization = encodeURIComponent(config.allowedOrganization);
  const response = await fetchImplementation(
    `${config.apiBaseUrl}/user/memberships/orgs/${organization}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  );

  if (response.status === 404) {
    throw new GitHubAccessError(
      `Active membership in ${config.allowedOrganization} is required`,
      403,
    );
  }

  if (!response.ok) {
    throw new GitHubAccessError(
      `Could not verify membership in ${config.allowedOrganization}`,
      502,
    );
  }

  const membership = (await response.json()) as { state?: string };
  if (membership.state !== "active") {
    throw new GitHubAccessError(
      `Active membership in ${config.allowedOrganization} is required`,
      403,
    );
  }
}
