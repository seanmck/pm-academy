import type { Configuration } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
    clientId: "6dfdf0c1-1d00-4f22-b0e7-0c80550a1f96",
    authority: "https://login.microsoftonline.com/consumers",
    redirectUri: window.location.origin,
  },
};

export const loginRequest = {
  scopes: ["openid", "profile", "email"],
};
