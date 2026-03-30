"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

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

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [skipTransition, setSkipTransition] = useState(false);
  const isResettingRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (isResettingRef.current) return;
      setDisplayIndex((d) => d + 1);
      setActiveIndex((a) => (a + 1) % N);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (displayIndex >= N) {
      isResettingRef.current = true;
      const t = setTimeout(() => {
        setSkipTransition(true);
        setDisplayIndex((d) => d - N);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setSkipTransition(false);
            isResettingRef.current = false;
          })
        );
      }, 580);
      return () => clearTimeout(t);
    }
  }, [displayIndex]);

  // Using a strict 100px mathematical slot grid for everything
  // This physically guarantees 0 vertical misalignment between the text and active bubble
  const offset = displayIndex * 100 - 100;

  return (
    <section className="relative w-full bg-[#FDFAF5] overflow-hidden min-h-screen pt-32 box-border">
      {/* ── Background Blobs ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute w-[620px] h-[620px] -top-40 -left-50 rounded-full bg-[radial-gradient(circle,rgba(123,179,68,0.13)_0%,transparent_70%)]" />
        <div className="absolute w-[460px] h-[460px] bottom-[20%] -right-24 rounded-full bg-[radial-gradient(circle,rgba(45,80,22,0.08)_0%,transparent_70%)]" />
      </div>

      {/* ── PART 1: Animated Hero Header ── */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 sm:px-12 box-border min-h-[50vh] xl:min-h-[55vh]">
        
        {/* Row Container */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-2 w-full text-center">
          <span
            className="flex items-center justify-center text-[#1A2010] font-bold tracking-tight text-[clamp(1.5rem,6vw,3.2rem)] leading-tight sm:leading-snug"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: "-0.02em" }}
          >
            We make your employees
          </span>

          {/* Vertical Slider Window — strictly 300px tall (3 slots * 100px) */}
          <div className="relative overflow-hidden h-[300px] w-full max-w-[480px] lg:max-w-none lg:w-[clamp(320px,45vw,520px)]">
            
            <div
              className={`absolute top-0 left-0 w-full ${
                skipTransition
                  ? "transition-none"
                  : "transition-transform duration-[550ms] ease-[cubic-bezier(0.76,0,0.17,1)]"
              }`}
              style={{ transform: `translateY(-${offset}px)` }}
            >
              {doubled.map((w, i) => {
                const realIdx = i % N;
                const isActive = realIdx === activeIndex;
                const isPrevNext =
                  realIdx === (activeIndex - 1 + N) % N ||
                  realIdx === (activeIndex + 1) % N;

                return (
                  // EXACT 100px flex slot enforcing 100% strict vertical centering of the children height
                  <div
                    key={`${w.label}-${i}`}
                    className="h-[100px] w-full flex items-center justify-center py-2"
                  >
                    <div
                      className={`flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-7 h-[76px] sm:h-[84px] rounded-full border-[1.5px] transition-all duration-[400ms] w-fit mx-auto ${
                        isActive ? "shadow-[0_8px_32px_rgba(45,80,22,0.09)]" : ""
                      }`}
                      style={{
                        background: isActive ? w.bg : "transparent",
                        borderColor: isActive ? w.border : "transparent",
                        opacity: isActive ? 1 : isPrevNext ? 0.32 : 0,
                        transform: isActive ? "scale(1)" : "scale(0.96)",
                      }}
                    >
                      <span
                        className="font-bold text-[clamp(1.2rem,5vw,2.8rem)] tracking-tight whitespace-nowrap"
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          letterSpacing: "-0.02em",
                          color: w.color,
                        }}
                      >
                        {w.label}
                      </span>
                      <span className="text-[clamp(20px,4vw,28px)] ml-1">{w.emoji}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Gradient Fade Masks */}
            <div className="pointer-events-none absolute left-0 right-0 top-0 h-10 bg-gradient-to-b from-[#FDFAF5] to-transparent z-[2]" />
            <div className="pointer-events-none absolute left-0 right-0 bottom-0 h-10 bg-gradient-to-t from-[#FDFAF5] to-transparent z-[2]" />
          </div>
        </div>
      </div>

      {/* ── PART 2: Sub Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-10 pb-[120px]">
        <div className="w-full max-w-[800px] flex flex-col items-center gap-7">
          <h2
            className="font-bold text-[#1A2010] leading-snug m-0 text-[clamp(1.4rem,2.8vw,2.2rem)] tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Your Employees Deserve Healthcare That Never Clocks Out
          </h2>

          <div className="w-12 h-[2.5px] rounded-sm bg-[#7BB344]" />

          <p
            className="font-normal text-[#4A7C2F] leading-relaxed m-0 text-[clamp(1rem,1.6vw,1.15rem)] max-w-[90%]"
            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
          >
            TGH Clinic partners with companies to deliver 24/7 medical access, onsite clinical care,
            health transformation programs, and preventive health camps — so your workforce stays
            healthy, productive, and present.
          </p>

          <Link
            href="#contact"
            className="mt-2 px-10 py-3.5 rounded-full border-[1.5px] border-[#2D5016] text-[#2D5016] bg-transparent font-semibold text-[1.05rem] tracking-wide transition-colors duration-300 hover:bg-[#2D5016] hover:text-white"
            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}