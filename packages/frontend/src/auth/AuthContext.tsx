import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig, loginRequest } from "./msalConfig";
import { setAuthState, resetUser } from "../analytics/posthog";

const AUTH_DISABLED = import.meta.env.VITE_AUTH_DISABLED === "true";
const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID;
const TOKEN_KEY = "pm-academy-token";
const USER_KEY = "pm-academy-user";
const ENTERED_KEY = "pm-academy-entered";

export interface AuthUser {
  id: string;
  email: string | null;
  displayName: string | null;
  provider: string;
}

interface AuthContextValue {
  status: "loading" | "guest" | "authenticated";
  isAuthenticated: boolean;
  hasEntered: boolean;
  user: AuthUser | null;
  loginWithMicrosoft: () => Promise<void>;
  loginWithGitHub: () => void;
  enterAsGuest: () => void;
  logout: () => void;
  getToken: () => string | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

// MSAL instance — initialized once, used only for Microsoft token acquisition
let msalInstance: PublicClientApplication | null = null;

function getMsalInstance(): PublicClientApplication {
  if (!msalInstance) {
    msalInstance = new PublicClientApplication(msalConfig);
  }
  return msalInstance;
}

function decodeJwtPayload(token: string): Record<string, unknown> {
  const parts = token.split(".");
  if (parts.length < 2) {
    throw new Error("Invalid JWT");
  }

  const base64Url = parts[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const paddedBase64 = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");

  return JSON.parse(atob(paddedBase64));
}

function isTokenExpired(token: string): boolean {
  try {
    const payload = decodeJwtPayload(token);
    return typeof payload.exp !== "number" || payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

interface AuthExchangeResponse {
  token: string;
  user: AuthUser;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<"loading" | "guest" | "authenticated">(
    AUTH_DISABLED ? "authenticated" : "loading",
  );
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (AUTH_DISABLED) {
      return { id: "dev", email: "dev@localhost", displayName: "Local Developer", provider: "microsoft" };
    }
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [hasEntered, setHasEntered] = useState<boolean>(() => {
    if (AUTH_DISABLED) return true;
    return localStorage.getItem(ENTERED_KEY) === "true";
  });

  // Stamp every captured event with the current auth state.
  useEffect(() => {
    if (status === "loading") return;
    setAuthState(status === "guest");
  }, [status]);

  // Initialize: check existing token or GitHub callback
  useEffect(() => {
    if (AUTH_DISABLED) return;

    async function init() {
      // Check for GitHub OAuth callback
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code) {
        // Clear the code from URL immediately
        window.history.replaceState({}, "", window.location.pathname);
        try {
          const res = await fetch("/api/auth/github", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
          });
          if (res.ok) {
            const data: AuthExchangeResponse = await res.json();
            localStorage.setItem(TOKEN_KEY, data.token);
            localStorage.setItem(USER_KEY, JSON.stringify(data.user));
            setUser(data.user);
            setStatus("authenticated");
            return;
          }
        } catch (err) {
          console.error("GitHub auth failed:", err);
        }
      }

      // Check for existing token
      const token = localStorage.getItem(TOKEN_KEY);
      if (token && !isTokenExpired(token)) {
        const storedUser = localStorage.getItem(USER_KEY);
        if (storedUser) {
          setUser(JSON.parse(storedUser));
          setStatus("authenticated");
          return;
        }
      }

      // No valid session — clear stale data
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setStatus("guest");
    }

    // Initialize MSAL in parallel (needed later for Microsoft login)
    const msal = getMsalInstance();
    msal
      .initialize()
      .then(() => msal.handleRedirectPromise())
      .catch(() => {});

    init();
  }, []);

  const loginWithMicrosoft = useCallback(async () => {
    const msal = getMsalInstance();
    try {
      // Ensure MSAL is initialized
      await msal.initialize();
      const result = await msal.loginPopup(loginRequest);
      const entraToken = result.idToken;

      // Exchange Entra token for app JWT
      const res = await fetch("/api/auth/microsoft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: entraToken }),
      });

      if (!res.ok) {
        throw new Error("Failed to exchange Microsoft token");
      }

      const data: AuthExchangeResponse = await res.json();
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      setUser(data.user);
      setStatus("authenticated");
    } catch (err) {
      console.error("Microsoft login failed:", err);
      throw err;
    }
  }, []);

  const loginWithGitHub = useCallback(() => {
    if (!GITHUB_CLIENT_ID) {
      console.error("VITE_GITHUB_CLIENT_ID not configured");
      return;
    }
    const redirectUri = window.location.origin;
    window.location.href =
      `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=read:user,user:email`;
  }, []);

  const enterAsGuest = useCallback(() => {
    localStorage.setItem(ENTERED_KEY, "true");
    setHasEntered(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ENTERED_KEY);
    setUser(null);
    setHasEntered(false);
    setStatus("guest");
    resetUser();
    // Clear MSAL cache
    if (msalInstance) {
      msalInstance.clearCache();
    }
  }, []);

  const getToken = useCallback((): string | null => {
    if (AUTH_DISABLED) return "";
    return localStorage.getItem(TOKEN_KEY);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        status,
        isAuthenticated: status === "authenticated",
        hasEntered,
        user,
        loginWithMicrosoft,
        loginWithGitHub,
        enterAsGuest,
        logout,
        getToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
