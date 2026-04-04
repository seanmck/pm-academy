import React, { useState, useEffect } from "react";
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import { msalConfig } from "./msalConfig";

export const authDisabled = import.meta.env.VITE_AUTH_DISABLED === "true";

export const msalInstance = authDisabled
  ? (null as unknown as PublicClientApplication)
  : new PublicClientApplication(msalConfig);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(authDisabled);

  useEffect(() => {
    if (authDisabled) return;
    msalInstance.initialize().then(() => {
      msalInstance.handleRedirectPromise().then(() => setReady(true));
    });
  }, []);

  if (!ready) return null;
  if (authDisabled) return <>{children}</>;
  return <MsalProvider instance={msalInstance}>{children}</MsalProvider>;
}
