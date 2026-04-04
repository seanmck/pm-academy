import React from "react";
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import { msalConfig } from "./msalConfig";

export const authDisabled = import.meta.env.VITE_AUTH_DISABLED === "true";

export const msalInstance = authDisabled
  ? (null as unknown as PublicClientApplication)
  : new PublicClientApplication(msalConfig);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  if (authDisabled) {
    return <>{children}</>;
  }
  return <MsalProvider instance={msalInstance}>{children}</MsalProvider>;
}
