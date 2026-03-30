"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = {
  id: number;
  company: string;
  name: string;
  role: string;
  quote: string;
  imageSrc: string;
  imageAlt: string;
  bgAccent: string;
};

const testimonials: Testimonial[] = [
  // {
  //   id: 1,
  //   company: "Dr. Reddy's",
  //   name: "Raju Komaravolu",
  //   role: "Head Strategic Partnerships & Alliances, Former Head of Specialty Cluster, Dr. Reddy's Laboratories",
  //   quote: "Having personally benefitted from the TGHC health coaching program, I decided to launch TGHC for my team at Dr. Reddy's. TGHC team was prompt in organizing an onsite launch and we had significantly higher sign-ups than anticipated. TGHC rewards program and quality of their coaches ensured 70% engagement from the cohort after 6 months and significant health outcomes. This engagement was achieved despite high travel and volume of work in the team.",
  //   imageSrc: "/images/raju.avif",
  //   imageAlt: "Raju Komaravolu",
  //   bgAccent: "#1A2010",
  // },
  {
    id: 1,
    company: "Growcoms",
    name: "George Kurian",
    role: "CEO, Co-Founder, Growcoms (Agri Tech) | Former Dohler, Novozymes, TATA Coffee, ITC & Synthite",
    quote: "Our journey with TGHC started with our personal health. TGHC is now adopted by the entire team. The rigour with which the TGHC team drives engagement & awareness is outstanding. Their omnichannel model is what is unique about them.",
    // Added fallback geoge.avif exactly as typed by user, but strictly mapped to first name concept
    imageSrc: "/images/george.avif",
    imageAlt: "George Kurian",
    bgAccent: "#244211",
  },
  {
    id: 2,
    company: "Psychiatrist",
    name: "Dr Priyanka Mahajan",
    role: "Psychiatrist, Mumbai",
    quote: "Mental health has become front and center during COVID and especially for professionals. We are seeing increasing cases of anxiety, stress and panic disorders and also depression in our practice. I encourage everyone to go through the TGHC program and seek help if they are feeling mentally, emotionally or physically stretched. After all, \"courage is not having the strength to go on, it is going on when you don't have the strength - Theodore Roosevelt\"",
    imageSrc: "/images/priyanka.avif",
    imageAlt: "Dr Priyanka Mahajan",
    bgAccent: "#163A24",
  },
  {
    id: 3,
    company: "ITC Limited",
    name: "Sanjiv Rangrass",
    role: "Former Group Head - R&D, Sustainability, Projects | Division CEO - Agribusiness, GM - HR | ITC Limited",
    quote: "As a former GM of HR at ITC Limited, Group Head and Divisional CEO, I always felt the need to engage my team members on genuine and outcomes-led wellbeing programs. TGHC has filled that gap in a way that delivers both health outcomes and employee engagement. They are truly passionate about health and wellbeing.",
    imageSrc: "/images/sanjeev.avif", // mapped exactly to user request spelling "sanjeev"
    imageAlt: "Sanjiv Rangrass",
    bgAccent: "#1A2010",
  },
];

export default function TestimonialSection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (dir: "next" | "prev") => {
      if (animating) return;
      setAnimating(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setActive((prev) =>
          dir === "next"
            ? (prev + 1) % testimonials.length
            : (prev - 1 + testimonials.length) % testimonials.length
        );
        setAnimating(false);
      }, 420);
    },
    [animating]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go("next");
      if (e.key === "ArrowLeft") go("prev");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go]);

  const current = testimonials[active];

  return (
    <section
      className="relative w-full overflow-hidden flex flex-col justify-between pt-16 md:pt-24"
      style={{
        backgroundColor: "#2D5016", // TGHC Primary Dark Green
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      {/* ── Soft bg overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: current.bgAccent, opacity: 0.35 }}
      />

      {/* ── Top Label ── */}
      <div className="relative z-20 px-8 md:px-16 w-full flex-shrink-0 mb-6 lg:mb-10">
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 500,
            color: "#FDFAF5",
            letterSpacing: "0.01em",
          }}
        >
          Testimonial
        </h2>
      </div>

      {/* ── Main Canvas ── */}
      <div className="relative w-full flex flex-col items-center flex-1">
        
        {/* Giant Watermark Text (Moved completely ABOVE the image) */}
        <div 
          className="w-full flex justify-center px-4 mb-4 md:mb-8 z-0 text-anim"
          key={`wm-${current.id}`}
        >
          <span
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: "clamp(46px, 12vw, 150px)",
              fontWeight: 800,
              color: "rgba(253, 250, 245, 0.12)",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              whiteSpace: "nowrap",
              textTransform: "uppercase"
            }}
          >
            {current.company}
          </span>
        </div>

        {/* Center Content Group */}
        <div className="relative z-10 w-[95%] lg:w-[85%] max-w-[860px] flex flex-col items-center pb-4 card-anim" key={`card-${current.id}`}>
          
          {/* Image Block: Changed from horizontal 16/9 to Vertical(Portrait) or Square with smaller Max Width */}
          <div className="w-[85%] max-w-[360px] relative aspect-[4/5] sm:aspect-square bg-[#1A2010] overflow-hidden drop-shadow-2xl border border-white/5 rounded-sm">
            
            <Image 
              src={current.imageSrc} 
              alt={current.imageAlt} 
              fill 
              className="object-cover relative z-10" 
              sizes="(max-width: 768px) 85vw, 360px" 
            />

            {/* Name/Role Overlay bottom-left */}
            <div className="absolute bottom-0 left-0 w-full p-5 md:p-6 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-20">
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(18px, 3vw, 24px)",
                  fontWeight: 600,
                  color: "#FDFAF5",
                  marginBottom: "6px",
                  lineHeight: 1.2,
                }}
              >
                {current.name}
              </h3>
              <p
                className="opacity-90 leading-snug"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(11px, 1.4vw, 13px)",
                  color: "#E8F0DC",
                  fontWeight: 500,
                }}
              >
                {current.role}
              </p>
            </div>
          </div>

          {/* Lower Quote Line Group */}
          <div className="relative w-full flex text-anim" key={`quote-${current.id}`}>
            
            {/* The vertical divider line dropping straight down */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[rgba(253,250,245,0.15)] -translate-x-1/2" />
            
            {/* The quote text right of the vertical line */}
            {/* min-height ensures the layout doesn't violently bounce when navigating between short and long quotes */}
            <div className="w-1/2 ml-auto pt-8 pl-6 md:pl-10 lg:pl-12 pr-2 lg:pr-8 pb-10 min-h-[300px] md:min-h-[200px] flex items-start">
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: 500,
                  color: "#FDFAF5",
                  margin: 0,
                }}
              >
                "{current.quote}"
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Nav Row ── */}
      <div className="relative z-20 w-full border-t border-[rgba(253,250,245,0.15)] mt-4 py-8 flex items-center justify-center gap-[60px] md:gap-[120px]">
        <button
          onClick={() => go("prev")}
          disabled={animating}
          aria-label="Previous testimonial"
          className="hover:text-white text-[rgba(253,250,245,0.6)] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed z-30"
        >
          <ChevronLeft size={28} strokeWidth={1.5} />
        </button>

        <div
          className="z-30"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "16px",
            color: "rgba(253,250,245,1)",
            letterSpacing: "0.05em",
          }}
        >
          <span>{active + 1}</span>
          <span className="mx-2 text-[rgba(253,250,245,0.4)]">/</span>
          <span className="text-[rgba(253,250,245,0.4)]">{testimonials.length}</span>
        </div>

        <button
          onClick={() => go("next")}
          disabled={animating}
          aria-label="Next testimonial"
          className="hover:text-white text-[rgba(253,250,245,0.6)] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed z-30"
        >
          <ChevronRight size={28} strokeWidth={1.5} />
        </button>
      </div>

      <style jsx>{`
        @keyframes subtleUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .card-anim {
          animation: fadeIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .text-anim {
          animation: subtleUp 0.45s 0.1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>
    </section>
  );
}
