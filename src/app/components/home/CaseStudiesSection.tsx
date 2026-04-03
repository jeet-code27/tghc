"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { TrendingDown, Users, ShieldCheck } from "lucide-react";
import AnimatedButton from "../ui/AnimatedButton";

const caseStudies = [
  {
    company: "Multinational FMCG Corporation",
    metric1: "15%",
    metric1Desc: "Reduction in YoY insurance premium costs",
    metric2: "70%",
    metric2Desc: "Adoption rate within first 90 days",
    title: "How proactive clinical care reversed chronic risks across 10,000+ employees.",
    desc: "By integrating TGHC's Onsite Clinic and Digital Coaching platforms, this FMCG giant achieved measurable ROI driven by reduced hospitalizations and improved productivity.",
    icon: <TrendingDown className="w-6 h-6 text-[#4caf50]" />,
    image: "/images/happy-employ.avif"
  },
  {
    company: "Leading Tech Enterprise",
    metric1: "65%",
    metric1Desc: "Members normalized their HbA1c levels",
    metric2: "92%",
    metric2Desc: "Reported lower daily stress metrics",
    title: "Reversing Metabolic Syndrome in a High-Performance Workforce.",
    desc: "A sedentary engineering workforce was experiencing rising rates of metabolic syndrome. TGHC deployed intensive behavior modification resulting in dramatic clinical reversals.",
    icon: <Users className="w-6 h-6 text-[#4caf50]" />,
    image: "/images/george.avif"
  },
  {
    company: "Manufacturing Conglomerate",
    metric1: "24/7",
    metric1Desc: "Continuous clinical oversight & support",
    metric2: "2.5x",
    metric2Desc: "Increase in preventive screenings",
    title: "Delivering equitable health outcomes to factory floor workers.",
    desc: "Through onsite health camps and localized digital tracking, TGHC enabled a proactive culture of health that transcended traditional desk-bound employee benefits.",
    icon: <ShieldCheck className="w-6 h-6 text-[#4caf50]" />,
    image: "/images/sanjeev.avif"
  }
];

export default function CaseStudiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("translate-y-0", "opacity-100");
          e.target.classList.remove("translate-y-12", "opacity-0");
        }
      });
    }, { threshold: 0.1 });
    
    const elements = sectionRef.current?.querySelectorAll(".scroll-anim");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="case-studies" 
      className="w-full py-20 md:py-32 bg-[#fdfdfc] overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        
        {/* Header */}
        <div className="scroll-anim flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 transform translate-y-12 opacity-0 transition-all duration-700 ease-out">
          <div className="max-w-[700px]">
            <h2
              className="font-bold leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2.4rem, 5vw, 3.6rem)", color: "#0a1f0a" }}
            >
              Proven B2B Outcomes
            </h2>
            <p
              className="text-[1.1rem] md:text-[1.15rem] leading-relaxed"
              style={{ color: "rgba(10,31,10,0.65)", fontFamily: "var(--font-dm-sans)" }}
            >
              We partner with industry-leading organizations to design evidence-based health interventions that directly translate into measurable clinical outcomes and financial returns.
            </p>
          </div>
          <AnimatedButton href="/success-stories" variant="outline">
            View All Case Studies →
          </AnimatedButton>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, i) => (
            <div 
              key={i}
              className="scroll-anim flex flex-col transform translate-y-12 opacity-0 transition-all duration-700 hover:-translate-y-2 group rounded-[24px] overflow-hidden bg-white shadow-[0_4px_24px_rgba(45,80,22,0.04)] border border-[rgba(45,80,22,0.06)]"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Image Banner */}
              <div className="relative w-full h-[220px] overflow-hidden">
                <Image 
                  src={study.image} 
                  alt={study.company} 
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover opacity-90 transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0a] to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
                    {study.icon}
                  </div>
                  <span 
                    className="font-semibold text-white tracking-wide text-sm"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {study.company}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col p-8 flex-1">
                <h3 
                  className="text-[1.35rem] font-bold leading-tight mb-3"
                  style={{ fontFamily: "var(--font-playfair)", color: "#163616" }}
                >
                  {study.title}
                </h3>
                <p 
                  className="text-[0.95rem] leading-relaxed mb-8 flex-1"
                  style={{ color: "rgba(22,54,22,0.7)", fontFamily: "var(--font-dm-sans)" }}
                >
                  {study.desc}
                </p>

                {/* Metrics */}
                <div className="flex flex-col gap-4 mt-auto rounded-xl p-5 bg-[#f6faf3] border border-[#e8f0dc]">
                  <div className="flex items-center gap-4">
                    <span className="text-[1.8rem] font-bold tracking-tight shrink-0" style={{ color: "#2c632c", fontFamily: "var(--font-playfair)" }}>
                      {study.metric1}
                    </span>
                    <span className="text-[0.8rem] uppercase font-semibold tracking-wide leading-tight" style={{ color: "rgba(44,99,44,0.75)", fontFamily: "var(--font-dm-sans)" }}>
                      {study.metric1Desc}
                    </span>
                  </div>
                  <div className="h-[1px] w-full bg-[#2c632c] opacity-10" />
                  <div className="flex items-center gap-4">
                    <span className="text-[1.8rem] font-bold tracking-tight shrink-0" style={{ color: "#2c632c", fontFamily: "var(--font-playfair)" }}>
                      {study.metric2}
                    </span>
                    <span className="text-[0.8rem] uppercase font-semibold tracking-wide leading-tight" style={{ color: "rgba(44,99,44,0.75)", fontFamily: "var(--font-dm-sans)" }}>
                      {study.metric2Desc}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
