import React, { useState, useRef, useEffect } from "react";
import { sendCoachMessage } from "../services/api";
import type { CoachMessage } from "@pm-academy/shared";

interface CoachPanelProps {
  isOpen: boolean;
  onClose: () => void;
  context?: { topic?: string; exercise?: string; domain?: string };
  profile: { domain: string } | null;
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
        background: "#1a1a2e",
        borderTopLeftRadius: 16,
        boxShadow: "-4px -4px 30px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        zIndex: 1000,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            color: "#6A85B6",
            letterSpacing: 2,
            fontSize: 14,
          }}
        >
          ◈ PM COACH
        </span>
        <span
          onClick={onClose}
          style={{
            color: "#888",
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
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent:
                msg.role === "user" ? "flex-end" : "flex-start",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                background:
                  msg.role === "user" ? "#E07A5F" : "#252540",
                color: "#eee",
                padding: "10px 14px",
                borderRadius: 10,
                maxWidth: "80%",
                fontSize: 14,
                lineHeight: 1.5,
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                background: "#252540",
                color: "#888",
                padding: "10px 14px",
                borderRadius: 10,
                fontSize: 14,
                fontStyle: "italic",
              }}
            >
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div
        style={{
          padding: "12px 16px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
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
          placeholder="Ask a question..."
          style={{
            flex: 1,
            background: "#13132a",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 8,
            padding: "10px 14px",
            color: "#eee",
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
            outline: "none",
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            background: "#6A85B6",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "10px 16px",
            cursor: loading || !input.trim() ? "default" : "pointer",
            opacity: loading || !input.trim() ? 0.5 : 1,
            fontWeight: 600,
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
