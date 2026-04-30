"use client";
import { useState, useEffect, useRef } from "react";
import { BlackCatClock, OrangeCatClock, GhostCatClock } from "../components/CatClock";
import { Particles } from "../components/Particles";


const cats = [
  {
    id: "black",
    name: "Midnight",
    emoji: "🖤",
    desc: "cool & mysterious",
    accent: "#00e5ff",
    glow: "rgba(0,229,255,0.22)",
    bg: "radial-gradient(ellipse at 40% 50%, #0d1a2a 0%, #0a0a0f 70%)",
    component: BlackCatClock,
  },
  {
    id: "orange",
    name: "Mango",
    emoji: "🟠",
    desc: "warm & cozy",
    accent: "#ff9a3c",
    glow: "rgba(255,154,60,0.22)",
    bg: "radial-gradient(ellipse at 40% 50%, #1f0e00 0%, #0a0a0f 70%)",
    component: OrangeCatClock,
  },
  {
    id: "ghost",
    name: "Spooky",
    emoji: "👻",
    desc: "derpy & chaotic",
    accent: "#c084fc",
    glow: "rgba(192,132,252,0.22)",
    bg: "radial-gradient(ellipse at 40% 50%, #120a1f 0%, #0a0a0f 70%)",
    component: GhostCatClock,
  },
];

function DigitalTime({ accent }: { accent: string }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
      setDate(now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div style={{
        fontSize: "clamp(44px, 9vw, 88px)",
        fontWeight: 900,
        color: accent,
        letterSpacing: "0.06em",
        fontVariantNumeric: "tabular-nums",
        fontFamily: "monospace",
        textShadow: `0 0 40px ${accent}55`,
        transition: "color 0.5s, text-shadow 0.5s",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}>
        {time}
      </div>
      <div style={{
        color: "#555",
        fontSize: "clamp(11px, 1.4vw, 15px)",
        marginTop: 10,
        letterSpacing: 3,
        textTransform: "uppercase",
      }}>
        {date}
      </div>
    </div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [prev, setPrev] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const clockRef = useRef<HTMLDivElement>(null);
  void clockRef; // reserved for future screenshot feature

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const switchCat = (i: number) => {
    if (i === selected || animating) return;
    setPrev(selected);
    setAnimating(true);
    setTimeout(() => {
      setSelected(i);
      setAnimating(false);
    }, 300);
  };

  const cat = cats[selected];
  const ClockComponent = cat.component;

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: cat.bg,
      transition: "background 0.7s ease",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Particles layer */}
      <Particles color={cat.accent} />

      {/* Header */}
      <header style={{
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        background: "rgba(10,10,15,0.55)",
        backdropFilter: "blur(16px)",
        position: "relative",
        zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>🐱</span>
          <span style={{
            fontWeight: 900,
            fontSize: 20,
            color: cat.accent,
            letterSpacing: "-0.5px",
            transition: "color 0.5s",
          }}>
            MeowClock
          </span>
        </div>
        <span style={{ color: "#333", fontSize: 12, letterSpacing: 1 }}>abstract cat clocks ✦</span>
      </header>

      {/* Main */}
      <main style={{
        flex: 1,
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "24px 16px" : "40px 64px",
        gap: isMobile ? 12 : 56,
        maxWidth: 1100,
        margin: "0 auto",
        width: "100%",
        position: "relative",
        zIndex: 5,
      }}>

        {/* Cat clock — with fade transition */}
        <div
          ref={clockRef}
          style={{
            width: isMobile ? "88%" : "50%",
            filter: `drop-shadow(0 0 80px ${cat.glow})`,
            transition: "filter 0.5s, opacity 0.3s, transform 0.3s",
            opacity: animating ? 0 : 1,
            transform: animating ? "scale(0.92)" : "scale(1)",
            flexShrink: 0,
          }}
        >
          <ClockComponent />
        </div>

        {/* Right panel */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: isMobile ? 14 : 26,
          alignItems: isMobile ? "center" : "flex-start",
          textAlign: isMobile ? "center" : "left",
          transition: "opacity 0.3s",
          opacity: animating ? 0 : 1,
        }}>
          {/* Cat label */}
          <div>
            <div style={{ color: "#444", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 5 }}>
              now watching
            </div>
            <div style={{
              fontSize: "clamp(24px, 3.5vw, 38px)",
              fontWeight: 900,
              color: cat.accent,
              transition: "color 0.5s",
              lineHeight: 1.1,
            }}>
              {cat.emoji} {cat.name}
            </div>
            <div style={{ color: "#444", fontSize: 13, marginTop: 5 }}>{cat.desc}</div>
          </div>

          {/* Digital time */}
          <DigitalTime accent={cat.accent} />

          {/* Switcher + Share row */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
            {cats.map((c, i) => (
              <button
                key={c.id}
                onClick={() => switchCat(i)}
                style={{
                  padding: "10px 20px",
                  borderRadius: 999,
                  border: `2px solid ${i === selected ? c.accent : "#222"}`,
                  background: i === selected ? `${c.accent}18` : "transparent",
                  color: i === selected ? c.accent : "#444",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.25s",
                }}
              >
                {c.emoji} {c.name}
              </button>
            ))}
          </div>

          <div style={{ color: "#2a2a2a", fontSize: 11 }}>
            meowclock.app ✦ your time, your cat
          </div>
        </div>
      </main>

      <footer style={{ padding: "14px 32px", textAlign: "center", color: "#1e1e1e", fontSize: 11, position: "relative", zIndex: 5 }}>
        made with 🐾 · MeowClock 2026
      </footer>
    </div>
  );
}
