import React, { useState } from "react";
import { updateProfile } from "../services/api";
import { T } from "../theme";

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      await updateProfile(domain);
      onComplete();
    } catch (e) {
      console.error("Failed to save profile", e);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const handleSkip = async () => {
    setLoading(true);
    setError("");
    try {
      await updateProfile("");
    } catch (e) {
      console.error("Failed to save profile", e);
    }
    onComplete();
  };

  return (
    <div
      style={{
        background: T.paper,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 480, width: "100%", textAlign: "center" }}>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 11,
            letterSpacing: 2,
            color: T.inkMuted,
            textTransform: "uppercase",
            marginBottom: 48,
          }}
        >
          PM Academy
        </div>

        <h1
          style={{
            fontFamily: T.fontSerif,
            fontSize: 28,
            fontWeight: 500,
            color: T.ink,
            marginBottom: 16,
          }}
        >
          Welcome
        </h1>

        <p
          style={{
            fontFamily: T.fontSerif,
            color: T.inkLight,
            fontSize: 14,
            lineHeight: 1.8,
            marginBottom: 32,
            maxWidth: 480,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          To tailor this syllabus to your work, describe your role. We'll adapt
          all examples, exercises, and tutoring to your context.
        </p>

        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            letterSpacing: 1.5,
            color: T.inkMuted,
            textTransform: "uppercase",
            textAlign: "left",
            marginBottom: 8,
          }}
        >
          Your role, industry, or company context
        </div>

        <textarea
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="e.g., we build AKS managed upgrades, we work on ACR, or we do Azure Linux"
          rows={4}
          style={{
            width: "100%",
            background: T.paper,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 8,
            padding: 16,
            color: T.ink,
            fontFamily: T.fontSerif,
            fontSize: 14,
            resize: "vertical",
            outline: "none",
            marginBottom: 24,
            boxSizing: "border-box",
          }}
        />

        {error && (
          <p
            style={{
              fontFamily: T.fontSerif,
              fontSize: 13,
              color: "#C4816E",
              marginBottom: 16,
            }}
          >
            {error}
          </p>
        )}

        <div
          onClick={!domain.trim() || loading ? undefined : handleSubmit}
          style={{
            fontFamily: T.fontSerif,
            fontSize: 16,
            color: !domain.trim() || loading ? T.inkMuted : T.accentDark,
            cursor: !domain.trim() || loading ? "default" : "pointer",
            marginBottom: 20,
          }}
          onMouseEnter={(e) => {
            if (domain.trim() && !loading)
              (e.currentTarget.style.textDecoration = "underline");
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
        >
          {loading ? "preparing..." : "Begin the syllabus →"}
        </div>

        <div
          onClick={loading ? undefined : handleSkip}
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 13,
            color: T.inkMuted,
            cursor: loading ? "default" : "pointer",
          }}
          onMouseEnter={(e) => {
            if (!loading)
              (e.currentTarget.style.textDecoration = "underline");
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
        >
          Skip — use general examples
        </div>
      </div>
    </div>
  );
}
