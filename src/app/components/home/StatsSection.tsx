"use client";

import { useEffect, useRef } from "react";
import AnimatedButton from "../ui/AnimatedButton";

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("translate-y-0", "opacity-100");
            e.target.classList.remove("translate-y-10", "opacity-0");
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll(".stat-card-anim");
    cards?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-16 md:py-24 px-6 md:px-12 bg-[#f6faf3]"
      style={{ borderBottom: "1px solid rgba(44,99,44,0.06)" }}
    >
      <div className="max-w-[1240px] mx-auto flex flex-col items-center">
        <div className="text-center max-w-[750px] mb-12 md:mb-16">
          <h2
            className="font-bold leading-snug mb-4 text-[clamp(2.2rem,4vw,3.2rem)]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#0a1f0a" }}
          >
            Proven and Published Health Outcomes
          </h2>
          <p
            className="text-[1.15rem]"
            style={{ color: "rgba(10,31,10,0.65)", fontFamily: "'DM Sans', system-ui, sans-serif" }}
          >
            Our members safely reduce their medications in a matter of weeks by
            tackling the root triggers of chronic illness.
          </p>
        </div>

        <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 gap-y-12 text-center divide-x-0 md:divide-x divide-[rgba(44,99,44,0.1)]">
          <StatCard num="4.8/5" label="Member Satisfaction Rating" delay="0ms" />
          <StatCard
            num="1.6%"
            label={
              <>
                Points Lower HbA1c<br />
                <span style={{ fontSize: "0.85rem", fontWeight: 400 }}>
                  (from 8.1% to 6.5%)
                </span>
              </>
            }
            delay="100ms"
          />
          <StatCard num="10%" label="Lower Systolic Blood Pressure" delay="200ms" />
          <StatCard num="20%" label="Reduction in Cholesterols" delay="300ms" />
          <StatCard num="50%" label="Lower Medications Usage" delay="400ms" />
        </div>

        <div className="mt-14 flex justify-center">
          <AnimatedButton href="/publications" variant="outline">
            View Research Publication →
          </AnimatedButton>
        </div>

      </div>
    </section>
  );
}

function StatCard({ num, label, delay }: { num: string; label: React.ReactNode; delay: string }) {
  return (
    <div
      className="stat-card-anim flex flex-col items-center transform translate-y-10 opacity-0 transition-all duration-[600ms] ease-out px-4"
      style={{ transitionDelay: delay }}
    >
      <div
        className="font-semibold mb-3 tracking-tight text-[clamp(2.4rem,4vw,3.5rem)]"
        style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#2c632c", lineHeight: 1 }}
      >
        {num}
      </div>
      <div
        className="text-[1rem] font-semibold leading-snug"
        style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(10,31,10,0.65)" }}
      >
        {label}
      </div>
    </div>
  );
}
