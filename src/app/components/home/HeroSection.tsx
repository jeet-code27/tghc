"use client";

import { useEffect, useState, useRef } from "react";

const words = [
  { label: "healthier",       emoji: "🌿", color: "#2D5016", bg: "#E8F0DC", border: "#A1C97A" },
  { label: "more productive", emoji: "⚡", color: "#7A5C13", bg: "#FDF5E6", border: "#E6D1A1" },
  { label: "less stressed",   emoji: "🧘", color: "#163A24", bg: "#E3EFE9", border: "#9EBFAE" },
  { label: "more energetic",  emoji: "🔥", color: "#8B4513", bg: "#F8EBE3", border: "#DDAA88" },
  { label: "better focused",  emoji: "🎯", color: "#4B5320", bg: "#EFF0E6", border: "#B5BE8C" },
  { label: "happier",         emoji: "😊", color: "#4A7C2F", bg: "#F0F5E6", border: "#C3D9A4" },
];

const doubled = [...words, ...words];
const N = words.length;

const ITEM_H   = 88;
const GAP      = 12;
const SLOT     = ITEM_H + GAP;
const WINDOW_H = SLOT * 3 - GAP;

export default function HeroSection() {
  const [activeIndex,    setActiveIndex]    = useState(0);
  const [displayIndex,   setDisplayIndex]   = useState(0);
  const [skipTransition, setSkipTransition] = useState(false);
  const isResettingRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (isResettingRef.current) return;
      setDisplayIndex(d => d + 1);
      setActiveIndex(a => (a + 1) % N);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (displayIndex >= N) {
      isResettingRef.current = true;
      const t = setTimeout(() => {
        setSkipTransition(true);
        setDisplayIndex(d => d - N);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          setSkipTransition(false);
          isResettingRef.current = false;
        }));
      }, 580);
      return () => clearTimeout(t);
    }
  }, [displayIndex]);

  const offset = displayIndex * SLOT - SLOT;

  return (
    <>
      <section
        style={{
          width: "100%",
          background: "#FDFAF5",
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* bg blobs — one section, one bg */}
        <div style={{ pointerEvents: "none", position: "absolute", inset: 0 }} aria-hidden="true">
          <div style={{ position: "absolute", width: 620, height: 620, top: -160, left: -200, borderRadius: "50%", background: "radial-gradient(circle,rgba(123,179,68,0.13) 0%,transparent 70%)" }} />
          <div style={{ position: "absolute", width: 460, height: 460, bottom: "20%", right: -100, borderRadius: "50%", background: "radial-gradient(circle,rgba(45,80,22,0.08) 0%,transparent 70%)" }} />
        </div>

        {/* ── PART 1: Slider — takes full 100vh, slider row centered ── */}
        <div
          style={{
            minHeight: "650px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 24px",
            boxSizing: "border-box",
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Headline + slider row */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <span
              style={{
                color: "#1A2010",
                fontFamily: "'Playfair Display', Georgia, serif",
                letterSpacing: "-0.02em",
                lineHeight: "1.2",
                minHeight: `${ITEM_H}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontSize: "clamp(1.8rem, 6vw, 3.8rem)",
                fontWeight: 700,
              }}
            >
              We make your employees
            </span>

            {/* Vertical slider */}
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                height: WINDOW_H,
                width: "clamp(260px, 40vw, 480px)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(-${offset}px)`,
                  transition: skipTransition ? "none" : "transform 0.55s cubic-bezier(0.76,0,0.17,1)",
                }}
              >
                {doubled.map((w, i) => {
                  const realIdx    = i % N;
                  const isActive   = realIdx === activeIndex;
                  const isPrevNext =
                    realIdx === (activeIndex - 1 + N) % N ||
                    realIdx === (activeIndex + 1) % N;

                  return (
                    <div
                      key={`${w.label}-${i}`}
                      style={{
                        height: ITEM_H,
                        marginBottom: GAP,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        paddingLeft: 26,
                        paddingRight: 26,
                        borderRadius: 26,
                        border: isActive ? `1.5px solid ${w.border}` : "1.5px solid transparent",
                        background: isActive ? w.bg : "transparent",
                        boxShadow: isActive ? "0 8px 32px rgba(45,80,22,0.09)" : "none",
                        opacity: isActive ? 1 : isPrevNext ? 0.32 : 0,
                        transition: "opacity 0.4s, background 0.35s, border-color 0.35s, box-shadow 0.35s",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontWeight: 700,
                          fontSize: "clamp(1.8rem, 6vw, 3.8rem)",
                          letterSpacing: "-0.02em",
                          color: w.color,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {w.label}
                      </span>
                      <span style={{ fontSize: 30 }}>{w.emoji}</span>
                    </div>
                  );
                })}
              </div>

              {/* fade masks */}
              <div style={{ pointerEvents: "none", position: "absolute", left: 0, right: 0, top: 0, height: 44, background: "linear-gradient(to bottom, #FDFAF5 40%, transparent 100%)", zIndex: 2 }} />
              <div style={{ pointerEvents: "none", position: "absolute", left: 0, right: 0, bottom: 0, height: 44, background: "linear-gradient(to top, #FDFAF5 40%, transparent 100%)", zIndex: 2 }} />
            </div>
          </div>

   
        </div>

        {/* ── PART 2: Sub content — flows right below, same background ── */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "40px 20px 100px",
            boxSizing: "border-box",
            gap: "28px",
          }}
        >
          <div style={{ maxWidth: "800px", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700,
                fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)",
                color: "#1A2010",
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
                margin: 0,
              }}
            >
              Your Employees Deserve Healthcare That Never Clocks Out
            </h2>

            <div style={{ width: 48, height: 2, borderRadius: 2, background: "#7BB344" }} />

            <p
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(1rem, 1.6vw, 1.15rem)",
                color: "#4A7C2F",
                lineHeight: 1.85,
                margin: 0,
              }}
            >
              TGH Clinic partners with companies to deliver 24/7 medical access, onsite clinical care,
              health transformation programs, and preventive health camps — so your workforce stays
              healthy, productive, and present.
            </p>

            <a
              href="#contact"
              style={{
                display: "inline-block",
                marginTop: "8px",
                padding: "16px 48px",
                borderRadius: "999px",
                border: "1.5px solid #2D5016",
                background: "transparent",
                color: "#2D5016",
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontWeight: 600,
                fontSize: "1.05rem",
                letterSpacing: "0.02em",
                textDecoration: "none",
                cursor: "pointer",
                transition: "background 0.25s, color 0.25s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "#2D5016";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#2D5016";
              }}
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(7px); }
        }
      `}</style>
    </>
  );
}