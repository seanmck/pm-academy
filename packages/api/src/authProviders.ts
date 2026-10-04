type Environment = Record<string, string | undefined>;

export function getEnabledAuthProviders(
  env: Environment = process.env,
): Set<string> {
  return new Set(
    (env.AUTH_PROVIDERS || "microsoft,github")
      .split(",")
      .map((provider) => provider.trim())
      .filter(Boolean),
  );
}

export function isAuthProviderEnabled(
  provider: string,
  enabledProviders: ReadonlySet<string>,
): boolean {
  if (enabledProviders.has(provider)) {
    return true;
  }

  const providerFamily = provider.split(":", 1)[0];
  return enabledProviders.has(providerFamily);
}
