import React, { useState, useRef, useEffect } from "react";
import { sendCoachMessage } from "../services/api";
import type { CoachMessage } from "@pm-academy/shared";
import { T } from "../theme";

interface CoachPanelProps {
  isOpen: boolean;
  onClose: () => void;
  context?: { topic?: string; exercise?: string; domain?: string };
  profile: { domain: string | null } | null;
}

export default function CoachPanel({
  isOpen,
  onClose,
  context,
  profile,
}: CoachPanelProps) {
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevContextRef = useRef(context);

  useEffect(() => {
    if (isOpen && !initialized) {
      const welcome: CoachMessage = {
        role: "assistant",
        content:
          context?.exercise
            ? `Let's work through this exercise together:\n\n"${context.exercise}"\n\nTake your time to think through it, then share your answer. I'll give you feedback and help you refine your thinking.`
            : "I'm your PM coach. Ask me anything about product management.",
      };
      setMessages([welcome]);
      setInitialized(true);
      prevContextRef.current = context;
    }
  }, [isOpen, initialized, context]);

  // Reset when context changes
  useEffect(() => {
    if (
      isOpen &&
      context !== prevContextRef.current &&
      JSON.stringify(context) !== JSON.stringify(prevContextRef.current)
    ) {
      setInitialized(false);
    }
  }, [isOpen, context]);

  // Reset when closed
  useEffect(() => {
    if (!isOpen) {
      setInitialized(false);
      setMessages([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: CoachMessage = { role: "user", content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      // Send only user/assistant messages (skip welcome if it's internal)
      const apiMessages = updated.filter(
        (_, i) => i > 0 || updated[0].role === "user"
      );
      const { content } = await sendCoachMessage(
        apiMessages,
        context?.topic,
        context?.exercise
      );
      setMessages((prev) => [...prev, { role: "assistant", content }]);
    } catch (e) {
      console.error("Coach error", e);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        right: 0,
        width: 420,
        height: 520,
        background: T.paper,
        border: `0.5px solid ${T.paperRule}`,
        borderTopLeftRadius: 16,
        boxShadow: "-4px -4px 20px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        zIndex: 1000,
        fontFamily: T.fontSerif,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `0.5px solid ${T.paperRule}`,
        }}
      >
        <span
          style={{
            fontFamily: T.fontSerif,
            fontSize: 15,
            color: T.accent,
          }}
        >
          Tutor
        </span>
        <span
          onClick={onClose}
          style={{
            color: T.inkMuted,
            cursor: "pointer",
            fontSize: 22,
            lineHeight: 1,
          }}
        >
          ×
        </span>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px 16px 8px",
        }}
      >
        {messages.map((msg, i) =>
          msg.role === "assistant" ? (
            <div key={i}>
              {i > 0 && (
                <div
                  style={{
                    height: 0.5,
                    background: T.paperRule,
                    marginBottom: 12,
                  }}
                />
              )}
              <div
                style={{
                  color: T.inkLight,
                  fontSize: 14,
                  lineHeight: 1.6,
                  fontFamily: T.fontSerif,
                  whiteSpace: "pre-wrap",
                  marginBottom: 12,
                }}
              >
                {msg.content}
              </div>
            </div>
          ) : (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  background: T.paperAlt,
                  border: `0.5px solid ${T.paperRule}`,
                  borderRadius: 8,
                  color: T.ink,
                  padding: "10px 14px",
                  maxWidth: "80%",
                  fontSize: 14,
                  lineHeight: 1.6,
                  fontFamily: T.fontSerif,
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.content}
              </div>
            </div>
          )
        )}
        {loading && (
          <div
            style={{
              color: T.inkMuted,
              fontSize: 14,
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              marginBottom: 12,
            }}
          >
            thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <div
        style={{
          padding: "12px 16px",
          borderTop: `0.5px solid ${T.paperRule}`,
          display: "flex",
          gap: 8,
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Write to your tutor..."
          style={{
            flex: 1,
            background: T.paper,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 8,
            padding: "10px 14px",
            color: T.ink,
            fontSize: 14,
            fontFamily: T.fontSerif,
            outline: "none",
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            background: "transparent",
            color: loading || !input.trim() ? T.inkMuted : T.accentDark,
            border: "none",
            borderRadius: 8,
            padding: "10px 12px",
            cursor: loading || !input.trim() ? "default" : "pointer",
            opacity: loading || !input.trim() ? 0.5 : 1,
            fontSize: 18,
            fontFamily: T.fontSerif,
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}
