"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import AnimatedButton from "../ui/AnimatedButton";

const tabsData = [
  {
    id: "diet",
    label: "Diet & Nutrition",
    title: "Nutritional Biochemistry",
    desc: "We do not enforce long fasts, alien foods, or fad diets. We analyze your body's biochemical responses and create highly personalized, continuous dietary adjustments that help control inflammation and insulin resistance, restoring your metabolic baseline.",
    bullets: [
      "✓ 70% of active members adopt mindful eating",
      "✓ No revenue conflicts from pre-packed meals",
      "✓ Tailored to individual cultural preferences"
    ],
    cta: "Explore Nutrition Coaching",
    img: "/images/yog-girl.jpg",
  },
  {
    id: "exercise",
    label: "Movement",
    title: "Exercise Physiology",
    desc: "Physical activity isn't just about weight loss—it is a critical driver for metabolic disease reversal. Our coaches implement realistic, phased exercise regimes that improve cardiovascular efficiency and musculoskeletal strength without risking injury or exhaustion.",
    bullets: [],
    cta: "Start Moving Better",
    img: "/images/boy.jpg",
  },
  {
    id: "stress",
    label: "Stress & Mindset",
    title: "Positive Psychology",
    desc: "Chronic stress triggers hormonal cascades that worsen everything from blood sugar to blood pressure. Our behavioral counseling provides practical toolkits and mindfulness strategies designed to help you detach from triggers and regain mental clarity.",
    bullets: [],
    cta: "Discover Counseling",
    img: "/images/george.avif",
  },
  {
    id: "sleep",
    label: "Sleep Hygiene",
    title: "Sleep Coaching",
    desc: "Chronic fatigue severely impacts your productivity and repair processes. Proper sleep architecture is essential for hormone balance. We provide actionable, science-based sleep coaching to completely revitalize your daily energy levels.",
    bullets: [],
    cta: "Improve Your Sleep",
    img: "/images/sanjeev.avif",
  }
];

export default function MicrostepsSection() {
  const [activeTab, setActiveTab] = useState("diet");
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
    const elements = sectionRef.current?.querySelectorAll(".scroll-anim");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeData = tabsData.find(t => t.id === activeTab) || tabsData[0];

  return (
    <section ref={sectionRef} id="program" className="w-full py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6">
        
        {/* Header */}
        <div className="scroll-anim transform translate-y-10 opacity-0 transition-all duration-700 ease-out max-w-[800px] mx-auto text-center mb-10 md:mb-14">
          <h2
            className="font-bold leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#0a1f0a" }}
          >
            The Core Pillars of Root-Cause Reversal
          </h2>
          <p
            className="text-[1.15rem] leading-relaxed"
            style={{ color: "rgba(10,31,10,0.65)", fontFamily: "var(--font-dm-sans)" }}
          >
            Transformative changes happen seamlessly when backed by medical science.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="scroll-anim transform translate-y-10 opacity-0 transition-all duration-700 delay-100 ease-out flex flex-wrap justify-center gap-2 mb-12 bg-[#f6faf3] p-2 rounded-full w-max mx-auto max-w-full">
          {tabsData.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-5 py-3 md:px-7 md:py-3 rounded-full border-none bg-transparent font-semibold cursor-pointer transition-all duration-300 outline-none select-none whitespace-nowrap text-sm md:text-[1rem]"
              style={{
                fontFamily: "var(--font-dm-sans)",
                backgroundColor: activeTab === tab.id ? "#ffffff" : "transparent",
                color: activeTab === tab.id ? "#0a1f0a" : "rgba(10,31,10,0.65)",
                boxShadow: activeTab === tab.id ? "0 4px 16px rgba(44,99,44,0.1)" : "none"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Window */}
        <div className="scroll-anim transform translate-y-10 opacity-0 transition-all duration-700 delay-200 ease-out">
          <div
            key={activeTab} // Forces React to unmount/remount triggering CSS animation
            className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20 items-center animate-fade-in"
          >
            {/* Left Content */}
            <div className="flex flex-col">
              <h3
                className="font-bold mb-5 leading-tight"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#0a1f0a" }}
              >
                {activeData.title}
              </h3>
              <p
                className="text-[1.1rem] leading-relaxed mb-8"
                style={{ color: "rgba(10,31,10,0.65)", fontFamily: "var(--font-dm-sans)" }}
              >
                {activeData.desc}
              </p>
              
              {activeData.bullets.length > 0 && (
                <ul className="flex flex-col gap-3 mb-8 text-[1.05rem]" style={{ color: "rgba(10,31,10,0.65)", fontFamily: "var(--font-dm-sans)" }}>
                  {activeData.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}

              <AnimatedButton variant="accent" className="self-start">
                {activeData.cta} →
              </AnimatedButton>
            </div>

            {/* Right Image */}
            <div className="relative w-full h-[350px] md:h-[450px] rounded-[24px] overflow-hidden shadow-2xl shadow-[#2c632c]/10">
              {/* Using img for generic Unsplash placeholder. Migrate to next/image when using local assets */}
              <img src={activeData.img} alt={activeData.title} className="absolute w-full h-full object-cover" />
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .animate-fade-in {
          animation: fadeSlide 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}