"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: 1,
    title: "24×7 Online Clinic Platform",
    desc: "Immediate access to medical advice and continuous coach check-ins via a dedicated digital portal.",
    image: "/images/online-platform.jpg",
    tag: "Digital Health",
    href: "/services/online-clinic",
  },
  {
    id: 2,
    title: "Health Transformation Program",
    desc: "Root-cause reversal of chronic metabolic and mind health disorders through intensive lifestyle medicine.",
    image: "/images/yog-girl.jpg",
    tag: "Root-Cause Reversal",
    href: "/services/health-transformation",
  },
  {
    id: 3,
    title: "Onsite Clinic Setup",
    desc: "Fully-equipped physical clinics operated directly at your workplace for continuous, proactive care.",
    image: "/images/onsite-clinic-setup.jpg",
    tag: "Workplace Care",
    href: "/services/onsite-clinic",
  },
  {
    id: 4,
    title: "Onsite Health Camps",
    desc: "Periodic diagnostic camps that identify high-risk employees through screening and rapid interventions.",
    image: "/images/onsite-health-camp.jpg",
    tag: "Preventive Screening",
    href: "/services/onsite-camps",
  },
];

// Duplicate to create seamless infinite loop
const CARDS = [...services, ...services];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Intersection-observer reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll(".scroll-anim");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Pause on hover
  const pause = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  };
  const resume = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="w-full py-16 md:py-24 overflow-hidden"
      style={{ background: "#f6faf3" }}
    >
      {/* Header */}
      <div className="max-w-[1240px] mx-auto px-6 mb-12">
        <div className="scroll-anim opacity-0 translate-y-10 transition-all duration-700 ease-out flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[650px]">
            <h2
              className="font-bold leading-tight mb-4"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)",
                color: "#1A2010",
                letterSpacing: "-0.02em",
              }}
            >
              Empowering healthier people and workplaces
            </h2>
            <p
              className="text-[1.1rem]"
              style={{ color: "rgba(26,32,16,0.65)", fontFamily: "var(--font-dm-sans)" }}
            >
              End-to-end clinical care — from digital platforms to fully operational onsite deployments.
            </p>
          </div>
          <p
            className="text-sm font-medium shrink-0 flex items-center gap-2"
            style={{ color: "#4A7C2F", fontFamily: "var(--font-dm-sans)" }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#4caf50] animate-pulse" />
            Hover to pause
          </p>
        </div>
      </div>

      {/* Infinite Scroll Track */}
      <div
        className="scroll-anim opacity-0 translate-y-10 transition-all duration-700 delay-150 ease-out relative w-full"
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {/* Fade edges */}
        {/* <div
          className="absolute inset-y-0 left-0 z-10 w-24 pointer-events-none"
          style={{ background: "linear-gradient(to right, #f6faf3, transparent)" }}
        />
        <div
          className="absolute inset-y-0 right-0 z-10 w-24 pointer-events-none"
          style={{ background: "linear-gradient(to left, #f6faf3, transparent)" }}
        /> */}

        {/* The moving track */}
        <div
          ref={trackRef}
          className="flex gap-6 w-max"
          style={{ animation: "marquee-cards 22s linear infinite" }}
        >
          {CARDS.map((service, i) => (
            <Link
              key={`${service.id}-${i}`}
              href={service.href}
              className="relative shrink-0 overflow-hidden rounded-[24px] group block no-underline"
              style={{
                width: "clamp(320px, 30vw, 440px)",
                height: "480px",
                boxShadow: "0 8px 32px rgba(45,80,22,0.10)",
              }}
            >
              {/* Full-brightness image */}
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="440px"
                className="object-cover transition-transform duration-[1400ms] group-hover:scale-105"
              />

              {/* Dual gradient: dark at bottom for text, dark at top for badge/arrow */}
              <div
                className="absolute inset-0 z-[1]"
                style={{
                  backgroundImage:
                    "linear-gradient(to top, rgba(5,14,5,0.95) 35%, rgba(5,14,5,0.15) 65%, transparent 100%), linear-gradient(to bottom, rgba(5,14,5,0.65) 0%, transparent 40%)",
                }}
              />

              {/* Top badge */}
              <div className="absolute top-5 left-5 z-10">
                <span
                  className="text-[0.72rem] font-bold uppercase tracking-[0.13em] px-3.5 py-2 rounded-full"
                  style={{
                    background: "rgba(10,31,10,0.75)",
                    color: "#a5d6a7",
                    border: "1px solid rgba(129,199,132,0.5)",
                    fontFamily: "var(--font-dm-sans)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                  }}
                >
                  {service.tag}
                </span>
              </div>

              {/* Arrow icon top-right — always visible, brightens on hover */}
              <div
                className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(10,31,10,0.65)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>

              {/* Text */}
              <div className="absolute inset-0 p-7 flex flex-col justify-end z-10">
                <h3
                  className="font-bold mb-2.5 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "1.65rem",
                    color: "#ffffff",
                    lineHeight: 1.2,
                  }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[0.9rem] leading-relaxed transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ color: "rgba(232,240,220,0.88)", fontFamily: "var(--font-dm-sans)" }}
                >
                  {service.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-cards {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .scroll-anim.in-view {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
