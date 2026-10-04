import assert from "node:assert/strict";
import test from "node:test";
import {
  getEnabledAuthProviders,
  isAuthProviderEnabled,
} from "../dist/authProviders.js";
import {
  exchangeGitHubCode,
  getGitHubConfig,
  getGitHubProvider,
  GitHubAccessError,
  requireGitHubOrganizationAccess,
} from "../dist/github.js";

const proximaConfig = getGitHubConfig({
  GITHUB_CLIENT_ID: "client-id",
  GITHUB_CLIENT_SECRET: "client-secret",
  GITHUB_WEB_URL: "https://msft.ghe.com/",
  GITHUB_API_URL: "https://msft.ghe.com/api/v3/",
  GITHUB_ALLOWED_ORGANIZATION: "azure-cloud-native",
});

test("normalizes Proxima endpoints and uses a host-specific provider", () => {
  assert.equal(proximaConfig.webBaseUrl, "https://msft.ghe.com");
  assert.equal(proximaConfig.apiBaseUrl, "https://msft.ghe.com/api/v3");
  assert.equal(getGitHubProvider(proximaConfig), "github:msft.ghe.com");
});

test("allows host-qualified Proxima tokens through the GitHub provider family", () => {
  const providers = getEnabledAuthProviders({ AUTH_PROVIDERS: "github" });

  assert.equal(
    isAuthProviderEnabled("github:msft.ghe.com", providers),
    true,
  );
  assert.equal(isAuthProviderEnabled("microsoft", providers), false);
});

test("exchanges OAuth codes against the configured GitHub host", async () => {
  let requestedUrl;
  const token = await exchangeGitHubCode(
    proximaConfig,
    "oauth-code",
    async (url) => {
      requestedUrl = url;
      return Response.json({ access_token: "token" });
    },
  );

  assert.equal(
    requestedUrl,
    "https://msft.ghe.com/login/oauth/access_token",
  );
  assert.equal(token, "token");
});

test("allows active organization members", async () => {
  await requireGitHubOrganizationAccess(
    proximaConfig,
    "token",
    async (url) => {
      assert.equal(
        url,
        "https://msft.ghe.com/api/v3/user/memberships/orgs/azure-cloud-native",
      );
      return Response.json({ state: "active" });
    },
  );
});

test("rejects users who are not organization members", async () => {
  await assert.rejects(
    requireGitHubOrganizationAccess(
      proximaConfig,
      "token",
      async () => new Response(null, { status: 404 }),
    ),
    (error) =>
      error instanceof GitHubAccessError &&
      error.status === 403 &&
      /azure-cloud-native/.test(error.message),
  );
});

test("rejects organization memberships that are not active", async () => {
  await assert.rejects(
    requireGitHubOrganizationAccess(
      proximaConfig,
      "token",
      async () => Response.json({ state: "pending" }),
    ),
    (error) =>
      error instanceof GitHubAccessError &&
      error.status === 403,
  );
});

test("fails closed when membership verification is unavailable", async () => {
  await assert.rejects(
    requireGitHubOrganizationAccess(
      proximaConfig,
      "token",
      async () => new Response(null, { status: 503 }),
    ),
    (error) =>
      error instanceof GitHubAccessError &&
      error.status === 502,
  );
});
