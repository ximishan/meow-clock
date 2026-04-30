"use client";
import { useEffect, useState } from "react";

interface ClockHands {
  hours: number;
  minutes: number;
  seconds: number;
}

function useClockHands(): ClockHands {
  const [hands, setHands] = useState<ClockHands>({ hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const s = now.getSeconds();
      const m = now.getMinutes();
      const h = now.getHours() % 12;
      setHands({
        seconds: s * 6,
        minutes: m * 6 + s * 0.1,
        hours: h * 30 + m * 0.5,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return hands;
}

// ── Black Cat ──────────────────────────────────────────────
export function BlackCatClock() {
  const { hours, minutes, seconds } = useClockHands();
  return (
    <svg viewBox="0 0 200 220" width="100%" height="100%" style={{ display: "block", margin: "0 auto" }}>
      {/* ears */}
      <polygon points="30,70 55,20 75,70" fill="#111" stroke="#00e5ff" strokeWidth="1.5" />
      <polygon points="125,70 145,20 170,70" fill="#111" stroke="#00e5ff" strokeWidth="1.5" />
      {/* inner ears */}
      <polygon points="38,65 55,30 70,65" fill="#1a1a2e" />
      <polygon points="130,65 145,30 162,65" fill="#1a1a2e" />
      {/* head */}
      <ellipse cx="100" cy="110" rx="72" ry="65" fill="#111" stroke="#00e5ff" strokeWidth="1.5" />
      {/* clock face ring */}
      <circle cx="100" cy="110" r="52" fill="#0a0a1a" stroke="#00e5ff" strokeWidth="1" strokeDasharray="4 3" />
      {/* hour marks */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 100 + 46 * Math.cos(angle);
        const y1 = 110 + 46 * Math.sin(angle);
        const x2 = 100 + 40 * Math.cos(angle);
        const y2 = 110 + 40 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00e5ff" strokeWidth={i % 3 === 0 ? 2 : 1} opacity="0.6" />;
      })}
      {/* eyes (glowing) */}
      <ellipse cx="78" cy="100" rx="12" ry="14" fill="#0a0a1a" stroke="#00e5ff" strokeWidth="1.5" />
      <ellipse cx="122" cy="100" rx="12" ry="14" fill="#0a0a1a" stroke="#00e5ff" strokeWidth="1.5" />
      <ellipse cx="78" cy="100" rx="6" ry="8" fill="#00e5ff" opacity="0.9" />
      <ellipse cx="122" cy="100" rx="6" ry="8" fill="#00e5ff" opacity="0.9" />
      <circle cx="80" cy="97" r="2" fill="white" opacity="0.8" />
      <circle cx="124" cy="97" r="2" fill="white" opacity="0.8" />
      {/* nose */}
      <polygon points="100,117 96,113 104,113" fill="#ff6b9d" />
      {/* mouth */}
      <path d="M96,117 Q100,122 104,117" fill="none" stroke="#ff6b9d" strokeWidth="1" />
      {/* whiskers */}
      <line x1="40" y1="112" x2="85" y2="115" stroke="#00e5ff" strokeWidth="0.8" opacity="0.5" />
      <line x1="40" y1="118" x2="85" y2="118" stroke="#00e5ff" strokeWidth="0.8" opacity="0.5" />
      <line x1="115" y1="115" x2="160" y2="112" stroke="#00e5ff" strokeWidth="0.8" opacity="0.5" />
      <line x1="115" y1="118" x2="160" y2="118" stroke="#00e5ff" strokeWidth="0.8" opacity="0.5" />
      {/* clock hands */}
      {/* hour */}
      <line
        x1="100" y1="110"
        x2={100 + 28 * Math.cos((hours - 90) * Math.PI / 180)}
        y2={110 + 28 * Math.sin((hours - 90) * Math.PI / 180)}
        stroke="white" strokeWidth="3" strokeLinecap="round"
      />
      {/* minute */}
      <line
        x1="100" y1="110"
        x2={100 + 38 * Math.cos((minutes - 90) * Math.PI / 180)}
        y2={110 + 38 * Math.sin((minutes - 90) * Math.PI / 180)}
        stroke="#00e5ff" strokeWidth="2" strokeLinecap="round"
      />
      {/* second */}
      <line
        x1="100" y1="110"
        x2={100 + 42 * Math.cos((seconds - 90) * Math.PI / 180)}
        y2={110 + 42 * Math.sin((seconds - 90) * Math.PI / 180)}
        stroke="#ff6b9d" strokeWidth="1" strokeLinecap="round"
      />
      <circle cx="100" cy="110" r="3" fill="#00e5ff" />
      {/* chin / body hint */}
      <ellipse cx="100" cy="175" rx="35" ry="18" fill="#111" stroke="#00e5ff" strokeWidth="1" opacity="0.7" />
      {/* tail */}
      <path d="M135,172 Q170,155 165,140 Q160,128 150,135" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// ── Orange Tabby ───────────────────────────────────────────
export function OrangeCatClock() {
  const { hours, minutes, seconds } = useClockHands();
  return (
    <svg viewBox="0 0 200 220" width="100%" style={{ display: "block", margin: "0 auto", width: "100%", height: "auto" }}>
      {/* ears */}
      <polygon points="35,75 58,25 78,75" fill="#e8722a" />
      <polygon points="122,75 142,25 165,75" fill="#e8722a" />
      <polygon points="44,70 58,38 72,70" fill="#ffb347" />
      <polygon points="128,70 142,38 156,70" fill="#ffb347" />
      {/* head */}
      <ellipse cx="100" cy="112" rx="70" ry="63" fill="#e8722a" />
      {/* tabby stripes on forehead */}
      <path d="M75,72 Q100,65 125,72" fill="none" stroke="#c85a15" strokeWidth="2" opacity="0.6" />
      <path d="M80,80 Q100,74 120,80" fill="none" stroke="#c85a15" strokeWidth="1.5" opacity="0.5" />
      {/* clock face */}
      <circle cx="100" cy="112" r="50" fill="#fff8f0" stroke="#e8722a" strokeWidth="2" />
      {/* hour marks */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 100 + 46 * Math.cos(angle);
        const y1 = 112 + 46 * Math.sin(angle);
        const x2 = 100 + 40 * Math.cos(angle);
        const y2 = 112 + 40 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e8722a" strokeWidth={i % 3 === 0 ? 2.5 : 1} />;
      })}
      {/* eyes */}
      <ellipse cx="78" cy="102" rx="13" ry="11" fill="#2d5a1b" stroke="#1a3a0a" strokeWidth="1" />
      <ellipse cx="122" cy="102" rx="13" ry="11" fill="#2d5a1b" stroke="#1a3a0a" strokeWidth="1" />
      <ellipse cx="78" cy="102" rx="5" ry="8" fill="#111" />
      <ellipse cx="122" cy="102" rx="5" ry="8" fill="#111" />
      <circle cx="80" cy="99" r="2" fill="white" />
      <circle cx="124" cy="99" r="2" fill="white" />
      {/* nose */}
      <polygon points="100,118 96,114 104,114" fill="#ff9eb5" />
      {/* mouth */}
      <path d="M96,118 Q100,124 104,118" fill="none" stroke="#ff9eb5" strokeWidth="1.2" />
      {/* whiskers */}
      <line x1="38" y1="114" x2="84" y2="116" stroke="#c85a15" strokeWidth="1" opacity="0.7" />
      <line x1="38" y1="120" x2="84" y2="120" stroke="#c85a15" strokeWidth="1" opacity="0.7" />
      <line x1="116" y1="116" x2="162" y2="114" stroke="#c85a15" strokeWidth="1" opacity="0.7" />
      <line x1="116" y1="120" x2="162" y2="120" stroke="#c85a15" strokeWidth="1" opacity="0.7" />
      {/* clock hands */}
      <line
        x1="100" y1="112"
        x2={100 + 28 * Math.cos((hours - 90) * Math.PI / 180)}
        y2={112 + 28 * Math.sin((hours - 90) * Math.PI / 180)}
        stroke="#3d1a00" strokeWidth="3.5" strokeLinecap="round"
      />
      <line
        x1="100" y1="112"
        x2={100 + 38 * Math.cos((minutes - 90) * Math.PI / 180)}
        y2={112 + 38 * Math.sin((minutes - 90) * Math.PI / 180)}
        stroke="#3d1a00" strokeWidth="2.5" strokeLinecap="round"
      />
      <line
        x1="100" y1="112"
        x2={100 + 42 * Math.cos((seconds - 90) * Math.PI / 180)}
        y2={112 + 42 * Math.sin((seconds - 90) * Math.PI / 180)}
        stroke="#ff4444" strokeWidth="1.2" strokeLinecap="round"
      />
      <circle cx="100" cy="112" r="3.5" fill="#3d1a00" />
      {/* body */}
      <ellipse cx="100" cy="177" rx="38" ry="20" fill="#e8722a" />
      {/* tail */}
      <path d="M138,175 Q175,158 170,140 Q165,125 152,133" fill="none" stroke="#e8722a" strokeWidth="7" strokeLinecap="round" />
      <path d="M138,175 Q175,158 170,140 Q165,125 152,133" fill="none" stroke="#ffb347" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// ── Derp Ghost Cat ─────────────────────────────────────────
export function GhostCatClock() {
  const { hours, minutes, seconds } = useClockHands();
  return (
    <svg viewBox="0 0 200 230" width="100%" style={{ display: "block", margin: "0 auto", width: "100%", height: "auto" }}>
      {/* glow effect */}
      <defs>
        <radialGradient id="ghostGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b388ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#b388ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="130" rx="90" ry="90" fill="url(#ghostGlow)" />
      {/* ears */}
      <polygon points="42,78 60,30 80,78" fill="#c9b8ff" stroke="#b388ff" strokeWidth="1.5" />
      <polygon points="120,78 140,30 158,78" fill="#c9b8ff" stroke="#b388ff" strokeWidth="1.5" />
      <polygon points="50,73 60,42 74,73" fill="#b388ff" opacity="0.5" />
      <polygon points="126,73 140,42 152,73" fill="#b388ff" opacity="0.5" />
      {/* head */}
      <ellipse cx="100" cy="112" rx="68" ry="62" fill="#ddd6ff" stroke="#b388ff" strokeWidth="2" />
      {/* clock ring */}
      <circle cx="100" cy="112" r="50" fill="white" fillOpacity="0.15" stroke="#b388ff" strokeWidth="1.5" />
      {/* hour marks */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 100 + 46 * Math.cos(angle);
        const y1 = 112 + 46 * Math.sin(angle);
        const x2 = 100 + 40 * Math.cos(angle);
        const y2 = 112 + 40 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b388ff" strokeWidth={i % 3 === 0 ? 2.5 : 1} />;
      })}
      {/* derpy wide eyes */}
      <circle cx="76" cy="100" r="16" fill="white" stroke="#b388ff" strokeWidth="1.5" />
      <circle cx="124" cy="100" r="16" fill="white" stroke="#b388ff" strokeWidth="1.5" />
      {/* spinning pupils */}
      <circle cx="76" cy="100" r="8" fill="#7c3aed" />
      <circle cx="124" cy="100" r="8" fill="#7c3aed" />
      <circle cx="79" cy="96" r="3" fill="white" />
      <circle cx="127" cy="96" r="3" fill="white" />
      <circle cx="72" cy="103" r="1.5" fill="white" opacity="0.6" />
      <circle cx="120" cy="103" r="1.5" fill="white" opacity="0.6" />
      {/* tiny shocked O mouth */}
      <ellipse cx="100" cy="122" rx="6" ry="8" fill="#7c3aed" opacity="0.8" />
      {/* blushed cheeks */}
      <ellipse cx="62" cy="116" rx="10" ry="6" fill="#ff9eb5" opacity="0.4" />
      <ellipse cx="138" cy="116" rx="10" ry="6" fill="#ff9eb5" opacity="0.4" />
      {/* whiskers */}
      <line x1="36" y1="110" x2="80" y2="113" stroke="#b388ff" strokeWidth="0.8" opacity="0.6" />
      <line x1="36" y1="117" x2="80" y2="117" stroke="#b388ff" strokeWidth="0.8" opacity="0.6" />
      <line x1="120" y1="113" x2="164" y2="110" stroke="#b388ff" strokeWidth="0.8" opacity="0.6" />
      <line x1="120" y1="117" x2="164" y2="117" stroke="#b388ff" strokeWidth="0.8" opacity="0.6" />
      {/* clock hands */}
      <line
        x1="100" y1="112"
        x2={100 + 28 * Math.cos((hours - 90) * Math.PI / 180)}
        y2={112 + 28 * Math.sin((hours - 90) * Math.PI / 180)}
        stroke="#4c1d95" strokeWidth="3.5" strokeLinecap="round"
      />
      <line
        x1="100" y1="112"
        x2={100 + 38 * Math.cos((minutes - 90) * Math.PI / 180)}
        y2={112 + 38 * Math.sin((minutes - 90) * Math.PI / 180)}
        stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round"
      />
      <line
        x1="100" y1="112"
        x2={100 + 42 * Math.cos((seconds - 90) * Math.PI / 180)}
        y2={112 + 42 * Math.sin((seconds - 90) * Math.PI / 180)}
        stroke="#f472b6" strokeWidth="1.2" strokeLinecap="round"
      />
      <circle cx="100" cy="112" r="3.5" fill="#7c3aed" />
      {/* ghost body bottom */}
      <path d="M32,170 L32,195 Q42,188 52,195 Q62,202 72,195 Q82,188 92,195 Q102,202 112,195 Q122,188 132,195 Q142,202 152,195 Q162,188 168,195 L168,170 Q134,185 100,175 Q66,185 32,170 Z" fill="#ddd6ff" stroke="#b388ff" strokeWidth="1.5" />
    </svg>
  );
}
