import React, { useState } from "react";
import { updateProfile } from "../services/api";

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await updateProfile(domain);
      onComplete();
    } catch (e) {
      console.error("Failed to save profile", e);
      setLoading(false);
    }
  };

  const handleSkip = async () => {
    setLoading(true);
    try {
      await updateProfile("");
      onComplete();
    } catch (e) {
      console.error("Failed to save profile", e);
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "#0f0f1a",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 600, width: "100%", textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            color: "#E07A5F",
            letterSpacing: 4,
            fontSize: 18,
            marginBottom: 48,
          }}
        >
          ◈ PM ACADEMY
        </div>

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 36,
            fontWeight: 600,
            color: "#eee",
            marginBottom: 16,
          }}
        >
          Welcome
        </h1>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: "#888",
            fontSize: 16,
            lineHeight: 1.6,
            marginBottom: 32,
            maxWidth: 480,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Tell us about your product domain and we'll personalize every lesson,
          exercise, and example to your world.
        </p>

        <textarea
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="e.g., B2B SaaS for healthcare — we build EHR integrations for mid-size clinics"
          rows={4}
          style={{
            width: "100%",
            background: "#1a1a2e",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 10,
            padding: 16,
            color: "#eee",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            resize: "vertical",
            outline: "none",
            marginBottom: 24,
          }}
        />

        <button
          onClick={handleSubmit}
          disabled={!domain.trim() || loading}
          style={{
            background: "#E07A5F",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "14px 32px",
            fontWeight: 600,
            fontSize: 16,
            fontFamily: "'DM Sans', sans-serif",
            cursor: domain.trim() && !loading ? "pointer" : "default",
            opacity: !domain.trim() || loading ? 0.5 : 1,
            transition: "opacity 0.2s",
            width: "100%",
            maxWidth: 320,
          }}
        >
          {loading ? "Saving..." : "Personalize My Course →"}
        </button>

        <div
          onClick={loading ? undefined : handleSkip}
          style={{
            color: "#666",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            marginTop: 20,
            cursor: loading ? "default" : "pointer",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => {
            if (!loading)
              (e.currentTarget.style.textDecoration = "underline");
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
        >
          Skip — use generic examples
        </div>
      </div>
    </div>
  );
}
