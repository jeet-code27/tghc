"use client";

import { ArrowRight, UserRound } from "lucide-react";
// import Image from "next/image"; // Uncomment when adding real doctor images

export default function AdvisorsSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-24 lg:py-32"
      style={{ backgroundColor: "#FDFAF5" }} // Unified Warm Ivory Background
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-12 items-center">
          
          {/* ── LEFT: Text Content ── */}
          <div className="flex flex-col justify-center w-full max-w-xl z-20">
            <h2
              className="text-3xl md:text-5xl lg:text-[3.2rem] font-bold leading-[1.15] mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1A2010" }}
            >
              Meet our expert panel of medical advisors
            </h2>
            <p
              className="text-base md:text-lg lg:text-[1.12rem] leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif", color: "#4A7C2F" }}
            >
              Our doctor advisors are proven leaders in cardiology, endocrinology, nephrology, psychiatry, internal medicine and other related fields of medicine. They believe in our mission of democratising safe and science-led whole-person health.
            </p>
            
            <div>
              <a
                href="#advisors"
                className="inline-flex items-center gap-2 pb-1 transition-all group cursor-pointer"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  color: "#1A2010",
                  borderBottom: "2px solid #2D5016",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#4A7C2F";
                  e.currentTarget.style.borderBottomColor = "#7BB344";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#1A2010";
                  e.currentTarget.style.borderBottomColor = "#2D5016";
                }}
              >
                Meet our Scientific Advisory Board
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* ── RIGHT: Clean Staggered Grid Mosaic ── */}
          <div className="relative w-full flex justify-center lg:justify-end items-center z-10 pt-8 lg:pt-0">
            
            <div className="flex gap-4 sm:gap-6 md:gap-8 items-center justify-center">
              
              {/* Column 1 (Shifted down) */}
              <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 translate-y-6">
                 <AvatarCard size="md" />
                 <AvatarCard size="lg" />
              </div>

              {/* Column 2 (Centered highest) */}
              <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 -translate-y-6">
                 <AvatarCard size="lg" />
                 <AvatarCard size="sm" />
                 <AvatarCard size="md" />
              </div>

              {/* Column 3 (Shifted down) */}
              <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 translate-y-2">
                 <AvatarCard size="md" />
                 <AvatarCard size="lg" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Reusable elegant Avatar card
function AvatarCard({ size }: { size: "sm" | "md" | "lg" }) {
  let dimensions = "";
  let iconSize = 24;

  if (size === "sm") {
    dimensions = "w-20 h-20 md:w-24 md:h-24";
    iconSize = 28;
  } else if (size === "md") {
    dimensions = "w-24 h-24 md:w-32 md:h-32";
    iconSize = 36;
  } else if (size === "lg") {
    dimensions = "w-28 h-28 md:w-40 md:h-40";
    iconSize = 48;
  }

  return (
    <div 
      className={`relative ${dimensions} rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(45,80,22,0.12)] border-[4px] md:border-[6px] border-[#FDFAF5] overflow-hidden transition-transform duration-500 hover:scale-105 cursor-pointer`}
      style={{ background: "linear-gradient(135deg, #E8F0DC 0%, #C3D9A4 100%)" }}
    >
        {/* Placeholder Icon. Replace this block entirely with your <Image /> when having photos */}
        <UserRound 
          size={iconSize} 
          color="#4A7C2F" 
          strokeWidth={1.5} 
          className="opacity-40" 
        />
        
        {/*
        <Image 
          src="/images/doctor-profile.jpg" 
          alt="Medical Advisor" 
          fill 
          className="object-cover" 
        />
        */}
    </div>
  );
}
