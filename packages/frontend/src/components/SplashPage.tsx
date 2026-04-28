import React, { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { CATALOG } from "@pm-academy/shared";
import { T, getModuleColor } from "../theme";
import { trackEvent } from "../analytics/posthog";

export default function SplashPage() {
  const { loginWithMicrosoft, loginWithGitHub, enterAsGuest } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    trackEvent("splash_viewed");
  }, []);

  const handleMicrosoft = async () => {
    trackEvent("sign_in_clicked", { provider: "microsoft", location: "splash" });
    setLoading(true);
    try {
      await loginWithMicrosoft();
    } catch {
      setLoading(false);
    }
  };

  const handleGitHub = () => {
    trackEvent("sign_in_clicked", { provider: "github", location: "splash" });
    loginWithGitHub();
  };

  const handleGuest = () => {
    trackEvent("splash_entered", { method: "guest" });
    enterAsGuest();
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top zone — Welcome + sign-in options */}
      <div
        style={{
          background: "#FFFEF9",
          textAlign: "center",
          padding: "64px 24px 56px",
          borderBottom: "1.5px solid #EBD5D0",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            letterSpacing: 2,
            color: "#B8A89A",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Azure Cloud Native PM Academy
        </div>
        <h1
          style={{
            fontFamily: "'Lora', serif",
            fontSize: 32,
            fontWeight: 500,
            color: "#3D3530",
            lineHeight: 1.25,
            marginBottom: 16,
          }}
        >
          Product Management
          <br />
          Foundations
        </h1>
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontStyle: "italic",
            fontSize: 15,
            color: "#8A7B6E",
            maxWidth: 520,
            margin: "0 auto 36px",
            lineHeight: 1.6,
          }}
        >
          A self-paced syllabus in five modules — with lessons, exercises, case
          studies, and an AI tutor, all tailored to your role and domain.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <button
            onClick={handleMicrosoft}
            disabled={loading}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: "#5E5E5E",
              background: "#FFFFFF",
              border: "1px solid #8C8C8C",
              borderRadius: 0,
              padding: "0 16px",
              height: 41,
              minWidth: 240,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 21 21"
              style={{ marginRight: 12 }}
            >
              <rect x="1" y="1" width="9" height="9" fill="#F25022" />
              <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
              <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
              <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
            </svg>
            {loading ? "Signing in..." : "Sign in with Microsoft"}
          </button>

          <button
            onClick={handleGitHub}
            disabled={loading}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFFFFF",
              background: "#24292f",
              border: "1px solid #24292f",
              borderRadius: 0,
              padding: "0 16px",
              height: 41,
              minWidth: 240,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="#FFFFFF"
              style={{ marginRight: 12 }}
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Sign in with GitHub
          </button>

          <div
            onClick={handleGuest}
            style={{
              fontFamily: "'Lora', serif",
              fontStyle: "italic",
              fontSize: 14,
              color: "#8A7B6E",
              cursor: "pointer",
              marginTop: 8,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            Continue as guest →
          </div>
          <div
            style={{
              fontFamily: "'Lora', serif",
              fontStyle: "italic",
              fontSize: 12,
              color: "#B8A89A",
              maxWidth: 320,
              lineHeight: 1.5,
            }}
          >
            Sign in to save progress and unlock the AI tutor and personalized
            content.
          </div>
        </div>
      </div>

      {/* Middle zone — Value props */}
      <div
        style={{
          background: "#FFFEF9",
          padding: "48px 24px 32px",
          borderBottom: "1.5px solid #EBD5D0",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 32,
          }}
        >
          <ValueProp
            title="Tailored to your role"
            body="AI rewrites every lesson and exercise with examples from your specific domain."
          />
          <ValueProp
            title="An AI tutor on demand"
            body="Discuss exercises, ask for feedback, and get domain-aware coaching anywhere in the syllabus."
          />
          <ValueProp
            title="Practice through case studies"
            body="Multi-turn simulations with realistic stakeholders and consequences."
          />
        </div>
      </div>

      {/* Bottom zone — Syllabus preview */}
      <div
        style={{
          background: "#F9F5EC",
          flex: 1,
          padding: "32px 24px 40px",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            position: "relative",
            paddingLeft: 80,
          }}
        >
          <div
            className="margin-line"
            style={{
              position: "absolute",
              left: 52,
              top: 0,
              bottom: 0,
              width: 1.5,
              background: "#EBD5D0",
              opacity: 0.6,
            }}
          />
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              letterSpacing: 1.5,
              color: "#B8A89A",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            Syllabus overview
          </div>

          {CATALOG[0].modules.map((mod, i) => (
            <div key={mod.id}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  position: "relative",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: -44,
                    fontFamily: "'Lora', serif",
                    fontSize: 18,
                    fontWeight: 500,
                    textAlign: "right",
                    width: 28,
                    color: getModuleColor(i),
                    opacity: 0.45,
                  }}
                >
                  {mod.id}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: 14,
                      fontWeight: 500,
                      color: "#3D3530",
                      marginBottom: 2,
                    }}
                  >
                    {mod.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontStyle: "italic",
                      fontSize: 12,
                      color: "#B8A89A",
                    }}
                  >
                    {mod.description}
                  </div>
                </div>
              </div>
              {i < CATALOG[0].modules.length - 1 && (
                <div
                  style={{
                    height: 0.5,
                    background: "#F0EBE3",
                    marginBottom: 16,
                  }}
                />
              )}
            </div>
          ))}

          <div style={{ marginTop: 28 }}>
            <div
              style={{
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
                fontSize: 12,
                color: "#B8A89A",
              }}
            >
              15 sections · 5 module exams · 9 case studies
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function ValueProp({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 15,
          fontWeight: 500,
          color: T.ink,
          marginBottom: 6,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          fontSize: 13,
          color: T.inkLight,
          lineHeight: 1.6,
        }}
      >
        {body}
      </div>
    </div>
  );
}
