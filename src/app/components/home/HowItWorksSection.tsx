"use client";

import { useEffect, useRef } from "react";
import AnimatedButton from "../ui/AnimatedButton";

const steps = [
  {
    num: "01",
    service: "Discovery & Needs Assessment",
    desc: "Your HR team connects with our clinical consultants. We understand your workforce size, existing health challenges, chronic condition burden, and business goals — at zero cost to you.",
  },
  {
    num: "02",
    service: "Baseline Health Audit",
    desc: "We screen your entire employee population through validated digital assessments and onsite checks — building a data-driven health risk profile across every department and seniority level.",
  },
  {
    num: "03",
    service: "Program Deployment",
    desc: "A tailored intervention goes live across your organisation. Employees access the 24×7 digital platform instantly while our clinical team sets up onsite clinics and schedules health camps — all within weeks.",
  },
  {
    num: "04",
    service: "Outcomes, ROI & Renewal",
    desc: "Every quarter, your HR team receives a detailed report showing clinical improvements, productivity gains, and insurance cost reductions. Most organisations see measurable outcomes within 90 days.",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".hw-anim").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="w-full py-20 md:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

          {/* ── LEFT — Sticky heading + CTAs ── */}
          <div className="hw-anim opacity-0 translate-y-8 transition-all duration-700 ease-out lg:sticky lg:top-[120px] lg:w-[42%] shrink-0 flex flex-col gap-6">
            <span
              className="inline-block text-[0.72rem] font-bold uppercase tracking-[0.18em] w-fit"
              style={{ color: "rgba(22,54,22,0.5)", fontFamily: "var(--font-dm-sans)" }}
            >
              How We Work
            </span>

            <h2
              className="font-bold leading-[1.12]"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2.4rem, 4.5vw, 3.5rem)",
                color: "#0a1f0a",
              }}
            >
              The smarter way to protect your people — and your bottom line.
            </h2>

            <p
              className="text-[1.05rem] leading-relaxed"
              style={{ color: "rgba(10,31,10,0.62)", fontFamily: "var(--font-dm-sans)" }}
            >
              No complexity. No jargon. Just proven, clinically-supervised health programs that your HR team can deploy in weeks — and measure from day one.
            </p>

            <div
              className="flex items-center gap-3 py-4 px-5 rounded-2xl"
              style={{ background: "#f6faf3", border: "1px solid rgba(44,99,44,0.1)" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-lg font-bold"
                style={{ background: "rgba(44,99,44,0.1)", color: "#2c632c" }}
              >
                ✓
              </div>
              <p
                className="text-[0.9rem] font-medium leading-snug"
                style={{ color: "rgba(10,31,10,0.75)", fontFamily: "var(--font-dm-sans)" }}
              >
                Trusted by India&apos;s largest organisations — outcomes now published in an international journal.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-2">
              <AnimatedButton href="#contact" variant="accent">
                Talk to Our Team →
              </AnimatedButton>
              <AnimatedButton href="/success-stories" variant="outline">
                View Case Studies
              </AnimatedButton>
            </div>
          </div>

          {/* ── RIGHT — Numbered Steps ── */}
          <div className="flex-1 flex flex-col">
            {steps.map((step, i) => (
              <div
                key={i}
                className="hw-anim opacity-0 translate-y-8 transition-all duration-700 ease-out group"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div
                  className="flex gap-6 py-8 cursor-default"
                  style={{
                    borderTop: "1px solid rgba(10,31,10,0.08)",
                    borderBottom: i === steps.length - 1 ? "1px solid rgba(10,31,10,0.08)" : "none",
                  }}
                >
                  {/* Step number */}
                  <div
                    className="text-[0.75rem] font-bold pt-1 shrink-0 w-8 transition-colors duration-300"
                    style={{
                      color: "rgba(10,31,10,0.3)",
                      fontFamily: "var(--font-dm-sans)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {step.num}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3
                      className="font-bold mb-2 transition-colors duration-300 group-hover:text-[#2c632c]"
                      style={{
                        fontFamily: "var(--font-playfair)",
                        fontSize: "clamp(1.3rem, 2vw, 1.55rem)",
                        color: "#0a1f0a",
                        lineHeight: 1.2,
                      }}
                    >
                      {step.service}
                    </h3>
                    <p
                      className="text-[0.97rem] leading-relaxed"
                      style={{ color: "rgba(10,31,10,0.6)", fontFamily: "var(--font-dm-sans)" }}
                    >
                      {step.desc}
                    </p>
                  </div>

                  {/* Arrow indicator */}
                  <div
                    className="hidden md:flex items-center justify-center w-8 h-8 rounded-full shrink-0 mt-1 transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                    style={{ color: "#2c632c" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        .hw-anim.in-view {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
