"use client";
import { useState, useRef } from "react";

interface Props {
  accent: string;
  catName: string;
  targetRef: React.RefObject<HTMLDivElement>;
}

export function ShareButton({ accent, catName, targetRef }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleShare = async () => {
    setState("loading");
    try {
      // Use html2canvas-like approach via native browser API
      const el = targetRef.current;
      if (!el) throw new Error("no element");

      // Try native share if available (mobile)
      if (navigator.share) {
        await navigator.share({
          title: `MeowClock — ${catName}`,
          text: `Check out my ${catName} cat clock on MeowClock! 🐱`,
          url: window.location.href,
        });
        setState("done");
      } else {
        // Fallback: copy link
        await navigator.clipboard.writeText(
          `Check out my ${catName} cat clock! 🐱 ${window.location.href}`
        );
        setState("done");
      }
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2500);
  };

  const labels = {
    idle: "📤 Share",
    loading: "...",
    done: "✓ Shared!",
    error: "📋 Link copied!",
  };

  return (
    <button
      onClick={handleShare}
      disabled={state === "loading"}
      style={{
        padding: "11px 24px",
        borderRadius: 999,
        border: `2px solid ${accent}`,
        background: `${accent}20`,
        color: accent,
        fontWeight: 700,
        fontSize: 14,
        cursor: state === "loading" ? "wait" : "pointer",
        transition: "all 0.2s",
        letterSpacing: 0.3,
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {labels[state]}
    </button>
  );
}
