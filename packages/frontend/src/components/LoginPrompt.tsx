import React, { useState } from "react";
import { AUTH_OPTIONS, useAuth } from "../auth/AuthContext";
import { T } from "../theme";

interface LoginPromptProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
}

export default function LoginPrompt({ isOpen, onClose, feature }: LoginPromptProps) {
  const { authError, loginWithMicrosoft, loginWithGitHub } = useAuth();
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleMicrosoft = async () => {
    setLoading(true);
    try {
      await loginWithMicrosoft();
    } catch {
      setLoading(false);
    }
  };

  const handleGitHub = () => {
    loginWithGitHub();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(61, 53, 48, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: T.paper,
          borderRadius: 12,
          padding: "36px 32px",
          maxWidth: 400,
          width: "90%",
          textAlign: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 20,
            fontWeight: 500,
            color: T.ink,
            marginBottom: 8,
          }}
        >
          Sign in to continue
        </div>
        <p
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            color: T.inkLight,
            lineHeight: 1.6,
            marginBottom: 28,
          }}
        >
          {feature} requires an authorized account to use.
        </p>

        {AUTH_OPTIONS.microsoft && <button
          onClick={handleMicrosoft}
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#5E5E5E",
            background: "#FFFFFF",
            border: "1px solid #8C8C8C",
            borderRadius: 4,
            padding: "0 16px",
            height: 41,
            cursor: loading ? "default" : "pointer",
            opacity: loading ? 0.6 : 1,
            marginBottom: 12,
            boxSizing: "border-box",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" style={{ marginRight: 12, flexShrink: 0 }}>
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
          </svg>
          {loading ? "Signing in..." : "Sign in with Microsoft"}
        </button>}

        {AUTH_OPTIONS.github && <button
          onClick={handleGitHub}
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#FFFFFF",
            background: "#24292f",
            border: "1px solid #24292f",
            borderRadius: 4,
            padding: "0 16px",
            height: 41,
            cursor: loading ? "default" : "pointer",
            opacity: loading ? 0.6 : 1,
            marginBottom: 20,
            boxSizing: "border-box",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" fill="#FFFFFF" style={{ marginRight: 12, flexShrink: 0 }}>
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          Sign in with GitHub
        </button>}

        {authError && (
          <div
            role="alert"
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              color: "#A4262C",
              lineHeight: 1.5,
              marginBottom: 16,
            }}
          >
            {authError}
          </div>
        )}

        <div
          onClick={onClose}
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 13,
            color: T.inkMuted,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.textDecoration = "underline"; }}
          onMouseLeave={(e) => { e.currentTarget.style.textDecoration = "none"; }}
        >
          {AUTH_OPTIONS.guest ? "Continue as guest" : "Cancel"}
        </div>
      </div>
    </div>
  );
}
