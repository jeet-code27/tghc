"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import AnimatedButton from "../ui/AnimatedButton";

const words = [
  { label: "Healthier",       color: "#81c784", bg: "rgba(129,199,132,0.15)", border: "rgba(129,199,132,0.5)" },
  { label: "More Productive", color: "#aed581", bg: "rgba(174,213,129,0.15)", border: "rgba(174,213,129,0.5)" },
  { label: "Less Stressed",   color: "#4db6ac", bg: "rgba(77,182,172,0.15)", border: "rgba(77,182,172,0.5)" },
  { label: "More Energetic",  color: "#ffb74d", bg: "rgba(255,183,77,0.15)", border: "rgba(255,183,77,0.5)" },
  { label: "Better Focused",  color: "#ba68c8", bg: "rgba(186,104,200,0.15)", border: "rgba(186,104,200,0.5)" },
  { label: "Happier",         color: "#4fc3f7", bg: "rgba(79,195,247,0.15)", border: "rgba(79,195,247,0.5)" },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((current) => (current + 1) % words.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const activeWord = words[activeIndex];

  return (
    <section 
      className="relative w-full overflow-hidden flex flex-col justify-center items-center px-6 py-16 md:py-24 box-border text-center"
      style={{
        minHeight: "92vh",
        background: "linear-gradient(135deg, #050e05 0%, #0a1f0a 40%, #163616 70%, #2c632c 100%)",
        marginTop: "76px" 
      }}
    >
      {/* Background Decorators */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute w-[450px] h-[450px] -top-[100px] -right-[100px] rounded-full filter blur-[70px] opacity-30 animate-pulse" style={{ background: "#4caf50", animationDuration: "6s" }} />
        <div className="absolute w-[300px] h-[300px] bottom-[60px] left-[10%] rounded-full filter blur-[70px] opacity-20" style={{ background: "#81c784" }} />
      </div>

      <div className="relative z-10 w-full max-w-[1000px] flex flex-col items-center">
        
        <span 
          className="inline-block px-5 py-2.5 rounded-full mb-10 text-[0.8rem] md:text-[0.9rem] font-bold tracking-[0.15em] uppercase"
          style={{ background: "rgba(76, 175, 80, 0.15)", color: "#a5d6a7", fontFamily: "var(--font-dm-sans)" }}
        >
          Metabolic and Mind Health Programs
        </span>

        {/* The single-line sentence requested by the user */}
        <h1
          className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-3 md:gap-4 mb-10 w-full"
          style={{ fontFamily: "var(--font-playfair)", color: "white" }}
        >
          <span 
            className="font-bold tracking-tight text-[clamp(2rem,7vw,4.5rem)] leading-tight text-white text-center md:whitespace-nowrap"
          >
            We make your employees 
          </span>
          
          <div className="relative overflow-hidden h-[64px] md:h-[86px] bg-[rgba(0,0,0,0.25)] border border-[rgba(255,255,255,0.15)] rounded-[100px] shadow-inner flex items-center justify-center px-5 sm:px-8 max-w-full">
             {/* CSS Grid stacking ensures the parent automatically scales its width perfectly to the widest word! */}
             <div className="grid place-items-center">
               {words.map((w, i) => {
                 // Determine relative position to active index
                 let translateY = "100%"; // Hiding below
                 let opacity = 0;
                 let scale = 0.85;
                 
                 if (i === activeIndex) {
                   translateY = "0%";
                   opacity = 1;
                   scale = 1;
                 } else if (i === (activeIndex - 1 + words.length) % words.length) {
                   // The previous item fading upwards
                   translateY = "-100%";
                   opacity = 0;
                   scale = 0.85;
                 }

                 return (
                   <div
                     key={i}
                     className="transition-all duration-[800ms] pointer-events-none flex items-center justify-center"
                     style={{
                       gridArea: "1 / 1",
                       transform: `translateY(${translateY}) scale(${scale})`,
                       opacity: opacity,
                       // Use a bouncy bezier curve for that premium Apple-like spring
                       transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)"
                     }}
                   >
                     <span
                       className="font-bold tracking-tight text-[clamp(1.5rem,5.5vw,3.2rem)] leading-none whitespace-nowrap"
                       style={{
                         color: w.color,
                         lineHeight: 1.1,
                         textShadow: `0 3px 16px ${w.color}50`
                       }}
                     >
                       {w.label}
                     </span>
                   </div>
                 );
               })}
             </div>
          </div>
        </h1>

        <p
          className="text-[clamp(1.1rem,1.8vw,1.25rem)] leading-relaxed mb-12 max-w-[700px]"
          style={{ color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
        >
          Completely virtual coaching on diet, exercise, stress and sleep with proven outcomes focused on root cause reversal for Cardiovascular Disease, Diabetes, Obesity and Mental Health issues.
        </p>

        {/* Avatars */}
        <div className="flex mb-12" style={{ marginLeft: "10px" }}>
          <Image src="/images/boy.jpg" alt="Member" width={64} height={64} className="rounded-full border-[3px] object-cover relative z-30" style={{ borderColor: "#163616", marginLeft: "-10px" }} />
          <Image src="/images/girl.avif" alt="Professional" width={64} height={64} className="rounded-full border-[3px] object-cover shadow-lg relative z-20" style={{ borderColor: "#163616", marginLeft: "-16px" }} />
          <Image src="/images/happy-employ.avif" alt="Provider" width={64} height={64} className="rounded-full border-[3px] object-cover shadow-lg relative z-10" style={{ borderColor: "#163616", marginLeft: "-16px" }} />
        </div>

        {/* Form */}
        <form className="flex flex-col sm:flex-row gap-3 w-full max-w-[550px]" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-8 py-5 rounded-full border border-[rgba(255,255,255,0.15)] outline-none shadow-xl text-[1.1rem] bg-[rgba(0,0,0,0.3)] text-white placeholder-[rgba(255,255,255,0.4)] focus:bg-[rgba(255,255,255,0.05)] transition-all"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          />
          <AnimatedButton type="submit" variant="accent" className="px-10 text-[1.05rem] shadow-xl">
            Get in Touch →
          </AnimatedButton>
        </form>

      </div>
    </section>
  );
}