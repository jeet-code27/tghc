"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Carrot, Footprints, BedDouble, Brain, Heart, ChevronDown } from "lucide-react";

type Bubble = { Icon: React.ElementType; pos: string; active?: boolean };
type Step = {
  id: string; color: string; bgColor: string;
  Icon: React.ElementType; title: string; description: string;
  imageSrc: string; imageAlt: string; bubbles: Bubble[];
};

const steps: Step[] = [
  {
    id: "nutrition", color: "#2D5016", bgColor: "#E8F0DC", Icon: Carrot,
    title: "Therapeutic Nutrition",
    description: "Food is medicine. Personalized nutrition plans help reverse chronic disease, stabilize blood sugar, and reduce inflammation based on published clinical protocols.",
    imageSrc: "/images/happy-family.jpg", imageAlt: "Healthy fresh food",
    bubbles: [
      { Icon: Footprints, pos: "top-[12%] left-[8%]" },
      { Icon: Carrot, pos: "top-[28%] right-[4%]", active: true },
    ],
  },
  {
    id: "movement", color: "#4A7C2F", bgColor: "#F0F5E6", Icon: Footprints,
    title: "Movement & Mobility",
    description: "Science-led physical activity coaching designed for your body's specific needs, improving circulation, mobility, and metabolic outcomes.",
    imageSrc: "/images/yog-girl.jpg", imageAlt: "Person exercising gently",
    bubbles: [
      { Icon: Brain, pos: "top-[8%] left-[12%]" },
      { Icon: BedDouble, pos: "top-[18%] right-[6%]" },
      { Icon: Footprints, pos: "top-[50%] right-[2%]", active: true },
      { Icon: Carrot, pos: "bottom-[14%] left-[8%]" },
    ],
  },
  {
    id: "sleep", color: "#163A24", bgColor: "#E3EBD8", Icon: BedDouble,
    title: "Restorative Sleep",
    description: "Quality sleep is foundational for cellular repair and hormone regulation. Our habits focus on optimizing your circadian rhythm for deep, restorative rest.",
    imageSrc: "/images/boy.jpg", imageAlt: "Peaceful sleep environment",
    bubbles: [
      { Icon: Heart, pos: "top-[8%] left-[12%]" },
      { Icon: Brain, pos: "top-[18%] right-[6%]" },
      { Icon: BedDouble, pos: "top-[50%] right-[2%]", active: true },
      { Icon: Footprints, pos: "bottom-[14%] left-[8%]" },
    ],
  },
  {
    id: "stress", color: "#7BB344", bgColor: "#EDF0E6", Icon: Brain,
    title: "Stress & Mindset",
    description: "Chronic stress disrupts hormones and immunity. We implement scientific stress-reduction protocols and mindfulness practices tailored to your lifestyle.",
    imageSrc: "/images/girl.avif", imageAlt: "Person practicing mindfulness",
    bubbles: [
      { Icon: Brain, pos: "top-[8%] left-[12%]", active: true },
      { Icon: BedDouble, pos: "top-[18%] right-[6%]" },
      { Icon: Carrot, pos: "bottom-[14%] left-[8%]" },
    ],
  },
  {
    id: "care", color: "#274712", bgColor: "#EBF2E1", Icon: Heart,
    title: "Continuous Care",
    description: "Our 24/7 care team provides ongoing support, data monitoring, and clinical guidance to ensure you stay firmly on your path to whole-person health.",
    imageSrc: "/images/happy-employ.avif", imageAlt: "Doctor consulting a patient",
    bubbles: [
      { Icon: Heart, pos: "top-[32%] right-[6%]", active: true },
      { Icon: Brain, pos: "bottom-[22%] right-[8%]" },
      { Icon: Footprints, pos: "bottom-[8%] left-[4%]" },
    ],
  },
];

function BubbleItem({ bubble, step, visible, delay }: {
  bubble: Bubble; step: Step; visible: boolean; delay: number;
}) {
  const BubbleIcon = bubble.Icon;
  return (
    <div
      className={`absolute ${bubble.pos} w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-500`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.4)",
        transitionDelay: `${delay}ms`,
        border: bubble.active ? `2px solid ${step.color}` : "2px solid #e5e7eb",
      }}
    >
      <BubbleIcon size={20} color={bubble.active ? step.color : "#9ca3af"} />
    </div>
  );
}

function CirclePanel({ step, visible }: { step: Step; visible: boolean }) {
  return (
    <div
      className={`absolute inset-0 transition-all duration-700 ease-in-out ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-[0.97] pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[88%] aspect-square rounded-full border" style={{ borderColor: 'rgba(45, 80, 22, 0.1)' }} />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[66%] aspect-square rounded-full border" style={{ borderColor: 'rgba(45, 80, 22, 0.08)' }} />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[54%] aspect-square rounded-full overflow-hidden shadow-2xl ring-4 ring-white relative bg-[#F0F5E6] flex items-center justify-center">
          <Image
            src={step.imageSrc}
            alt={step.title}
            fill
            className="object-cover relative z-10"
            sizes="(max-width: 768px) 55vw, 28vw"
          />
        </div>
      </div>
      {step.bubbles.map((bubble, i) => (
        <BubbleItem key={i} bubble={bubble} step={step} visible={visible} delay={i * 80 + 200} />
      ))}
    </div>
  );
}

export default function MicrostepsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Use refs so event handlers always read latest values without re-registering
  const activeIndexRef = useRef(-1);
  const isLockedRef = useRef(false);
  const lastScrollTime = useRef(0);
  const touchStartY = useRef(0);

  // Bypass the intro phase (-1) on mobile screens so at least 1 card is immediately visible
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setActiveIndex(0);
    }
  }, []);

  useEffect(() => { activeIndexRef.current = activeIndex; }, [activeIndex]);

  // ── Intersection observer: lock scroll when section is fully in view ──
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isLockedRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.4;
      },
      { threshold: [0.4] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // ── Core advance logic ──
  // Returns true if the section "consumed" the scroll event (step changed),
  // false if the page should scroll normally (we're at first/last card).
  const tryAdvance = (dir: "down" | "up"): boolean => {
    if (!isLockedRef.current) return false;

    const now = Date.now();
    if (now - lastScrollTime.current < 700) return true; // debounce but still consume

    const idx = activeIndexRef.current;

    if (dir === "down" && idx < steps.length - 1) {
      // More cards below → step forward, consume scroll
      lastScrollTime.current = now;
      const next = idx + 1;
      activeIndexRef.current = next;
      setActiveIndex(next);
      return true;
    }

    if (dir === "up" && idx > -1) {
      // More cards above (or dropping back to intro) → step back, consume scroll
      lastScrollTime.current = now;
      const prev = idx - 1;
      activeIndexRef.current = prev;
      setActiveIndex(prev);
      return true;
    }

    // At first card scrolling up, or last card scrolling down → release to page
    return false;
  };

  // ── Wheel handler ──
  useEffect(() => {
    const fn = (e: WheelEvent) => {
      // Disable scroll lock completely on mobile devices
      if (window.innerWidth < 768) return;
      
      const consumed = tryAdvance(e.deltaY > 0 ? "down" : "up");
      if (consumed) e.preventDefault();
    };
    window.addEventListener("wheel", fn, { passive: false });
    return () => window.removeEventListener("wheel", fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Touch handler ──
  useEffect(() => {
    const onStart = (e: TouchEvent) => { touchStartY.current = e.touches[0].clientY; };
    const onMove = (e: TouchEvent) => {
      // Disable touch hacking completely on mobile devices
      if (window.innerWidth < 768) return;
      if (!isLockedRef.current) return;
      const d = touchStartY.current - e.touches[0].clientY;
      const idx = activeIndexRef.current;
      // Prevent page scroll if we are actively navigating within the cards
      if (d > 0 && idx < steps.length - 1) e.preventDefault();
      if (d < 0 && idx > -1) e.preventDefault();
    };
    const onEnd = (e: TouchEvent) => {
      if (window.innerWidth < 768) return;
      const d = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(d) < 40) return;
      tryAdvance(d > 0 ? "down" : "up");
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Safe fallback to step 0 details when viewing the purely text-based Intro phase (-1)
  const current = activeIndex === -1 ? steps[0] : steps[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden min-h-[600px] md:h-[100dvh] flex flex-col justify-center py-10 md:py-0"
      style={{ backgroundColor: "#FDFAF5" }}
    >
      {/* Per-step bg tint */ }
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: current.bgColor, opacity: 0.15 }}
      />

      <div className="relative z-10 w-full h-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 lg:gap-40">

        {/* ── LEFT ── */}
        <div className="hidden md:flex items-center justify-center relative">
          <div className="relative w-[min(42vw,480px)] h-[min(42vw,480px)]">
            {steps.map((step, i) => (
              <CirclePanel 
                key={step.id} 
                step={step} 
                // Render the first image graphic when sitting in intro state
                visible={activeIndex === -1 ? i === 0 : i === activeIndex} 
              />
            ))}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="flex flex-col justify-center h-full px-6 md:px-4 lg:px-8 gap-10">

          {/* Heading — Animated: pushes down to center safely during intro, slides rigidly up when activeIndex >= 0 */}
          <div 
            className="flex-shrink-0 pt-16 md:pt-24 lg:pt-32 transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{ 
              transform: activeIndex === -1 ? 'translateY(max(15vh, 100px))' : 'translateY(0)' 
            }}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-[2.6rem] font-bold leading-tight mb-4"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1A2010" }}
            >
              Lasting Health Starts with Small, Daily Habits
            </h2>
            <p
              className="text-sm md:text-base lg:text-[1.05rem] leading-relaxed max-w-2xl"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif", color: "#4A7C2F" }}
            >
              Transformative behavior change doesn't require massive leaps.
              Consistent, science-backed habits focused on 5 key behaviors drive
              lasting improvements to whole-person health.
            </p>
          </div>

          {/* ── Scrolling cards ── */}
          <div className="relative flex-1 min-h-[300px] md:min-h-0 overflow-hidden w-full max-w-[500px] mx-auto md:max-w-none">
            {steps.map((step, i) => {
              const CardIcon = step.Icon;

              // Scroll DOWN  → incoming card slides up from bottom
              // By using 120% + 60px, we guarantee that cards hiding below completely clear 
              // the bottom-12 (48px) upward translation margin across all tiny mobile screens!
              let ty = "0%";
              let alpha = 1;
              let z = 10;
              if (i > activeIndex) {
                 ty = "calc(100% + 80px)"; 
                 alpha = 0;
                 z = 0;
              }
              if (i < activeIndex) {
                 ty = "calc(-100% - 80px)";
                 alpha = 0;
                 z = 0;
              }

              return (
                <div
                  key={step.id}
                  className="absolute inset-0 transition-all duration-[750ms] ease-in-out"
                  style={{ transform: `translateY(${ty})`, opacity: alpha, zIndex: z }}
                >
                  <div
                    className="absolute md:bottom-12 top-0 md:top-auto left-0 right-0 mx-0 rounded-3xl shadow-sm border flex flex-col"
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderColor: "rgba(45, 80, 22, 0.08)",
                    }}
                  >
                    <div className="flex flex-col flex-1 justify-between h-full p-6 sm:p-7 md:p-8 md:h-[320px]">
                      {/* Title row */}
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: step.color + "1A" }}
                          >
                            <CardIcon size={24} color={step.color} />
                          </div>
                          <h3
                            className="text-2xl md:text-3xl font-bold"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: step.color }}
                          >
                            {step.title}
                          </h3>
                        </div>
                        <p
                          className="text-base md:text-[1.1rem] leading-relaxed"
                          style={{ fontFamily: "'DM Sans', system-ui, sans-serif", color: "#4A5C3A" }}
                        >
                          {step.description}
                        </p>
                      </div>

                      {/* Bottom control */}
                      <div className="flex items-center justify-between mt-6">
                        <div className="flex gap-[6px] items-center">
                          {steps.map((s) => (
                            <div
                              key={s.id}
                              className="rounded-full transition-all duration-300"
                              style={{
                                width: s.id === step.id ? "24px" : "8px",
                                height: "8px",
                                backgroundColor: s.id === step.id ? step.color : "#E8F0DC",
                              }}
                            />
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            if (activeIndex < steps.length - 1) setActiveIndex(activeIndex + 1);
                          }}
                          className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-opacity border"
                          style={{
                            backgroundColor: "#FDFAF5",
                            borderColor: "rgba(45, 80, 22, 0.1)",
                            opacity: activeIndex < steps.length - 1 ? 1 : 0.3
                          }}
                          aria-label="Next"
                        >
                          <ChevronDown size={20} color="#2D5016" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile nav */}
          <div className="flex md:hidden flex-shrink-0 justify-between items-center pb-6">
            <button
              onClick={() => { if (activeIndex > -1) setActiveIndex(i => i - 1); }}
              disabled={activeIndex === -1}
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white disabled:opacity-40 transition-colors shadow-md"
              style={{ backgroundColor: current.color, fontFamily: "'DM Sans', sans-serif" }}
            >← Prev</button>
            <span
              className="text-sm font-bold opacity-0 transition-opacity"
              style={{ color: "#2D5016", fontFamily: "'DM Sans', sans-serif", opacity: activeIndex === -1 ? 0 : 1 }}
            >
              {Math.max(1, activeIndex + 1)} / {steps.length}
            </span>
            <button
              onClick={() => { if (activeIndex < steps.length - 1) setActiveIndex(i => i + 1); }}
              disabled={activeIndex === steps.length - 1}
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white disabled:opacity-40 transition-colors shadow-md"
              style={{ backgroundColor: current.color, fontFamily: "'DM Sans', sans-serif" }}
            >Next →</button>
          </div>
        </div>
      </div>
    </section>
  );
}