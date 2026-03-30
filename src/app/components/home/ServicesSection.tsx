"use client";

import { useRef } from "react";
// import Image from "next/image"; // Uncomment when you add the actual images

const services = [
  {
    id: 1,
    title: "24×7 Online Clinic Platform",
    image: "", // Placeholder for future image paths e.g. "/images/service-1.jpg"
  },
  {
    id: 2,
    title: "Health Transformation Program",
    image: "",
  },
  {
    id: 3,
    title: "Onsite Clinic Setup",
    image: "",
  },
  {
    id: 4,
    title: "Onsite Health Camps",
    image: "",
  },
];

export default function ServicesSection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 400; // rough width of one card + gap
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full py-12 pb-10 md:py-24 md:pb-28" style={{ background: "#FDFAF5" }}>
      <div className="max-w-[1240px] mx-auto px-6">
        
        {/* ── Header Area ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#1A2010",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              maxWidth: "600px",
            }}
          >
            Empowering healthier people and workplaces
          </h2>
          
          {/* Navigation Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous service"
              className="flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-200"
              style={{ background: "#F6F3EA", color: "#2D5016", border: "1px solid rgba(45,80,22,0.1)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#E8F0DC"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#F6F3EA"; }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next service"
              className="flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-200"
              style={{ background: "#F6F3EA", color: "#2D5016", border: "1px solid rgba(45,80,22,0.1)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#E8F0DC"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#F6F3EA"; }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Slider Area ── */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8"
          style={{
            scrollbarWidth: "none", /* Firefox */
            msOverflowStyle: "none", /* IE/Edge */
          }}
        >
          {services.map((service) => (
            <div
              key={service.id}
              className="relative shrink-0 snap-start overflow-hidden rounded-[24px]"
              style={{
                width: "min(85vw, 380px)",
                height: "480px",
                background: "linear-gradient(135deg, #F0F5E6 0%, #E3EBD8 100%)",
                boxShadow: "0 12px 32px rgba(45,80,22,0.06)",
              }}
            >
              {/* IMAGE PLACEHOLDER 
                  Jab image ready ho jaye, yahan next/image component daalna:
                  <Image src={service.image} alt={service.title} fill className="object-cover" />
              */}

              {/* Temporary illustration layer so it looks nice before images are added */}
              <div aria-hidden="true" className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at top right, #FFFFFF 0%, transparent 60%)" }} />
              <svg aria-hidden="true" className="absolute bottom-0 right-0 w-full h-1/2 text-[#7BB344] opacity-[0.05]" viewBox="0 0 100 100" preserveAspectRatio="none" fill="currentColor">
                <path d="M0,100 C30,70 70,50 100,20 L100,100 Z" />
              </svg>

              {/* Card Title Override */}
              <div className="absolute inset-0 p-8 flex flex-col z-10">
                <h3
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontWeight: 600,
                    fontSize: "1.35rem",
                    color: "#1A2010",
                    lineHeight: 1.3,
                  }}
                >
                  {service.title}
                </h3>
                
                {/* Visual tag telling you to add image later */}
                <span className="mt-auto px-4 py-2 text-[11.5px] font-medium tracking-wide rounded-full uppercase self-start" style={{ background: "rgba(255,255,255,0.7)", color: "#2D5016", fontFamily: "'DM Sans', sans-serif" }}>
                  Add background later
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
      
      {/* Hide CSS scrollbar for cleaner look */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
