"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const advisors = [
  { img: "/images/george.avif", title: "Cardiology", role: "Advisory Panel" },
  { img: "/images/girl.avif", title: "Endocrinology", role: "Advisory Panel" },
  { img: "/images/priyanka.avif", title: "Psychiatry", role: "Advisory Panel" },
  { img: "/images/raju.avif", title: "Nephrology", role: "Advisory Panel" },
];

export default function AdvisorsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("translate-y-0", "opacity-100");
          e.target.classList.remove("translate-y-10", "opacity-0");
        }
      });
    }, { threshold: 0.1 });
    const elements = sectionRef.current?.querySelectorAll(".scroll-anim");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="advisors" className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        
        <div className="scroll-anim transform translate-y-10 opacity-0 transition-all duration-700 ease-out max-w-[800px] mx-auto text-center mb-12 md:mb-16">
          <h2
            className="font-bold leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#0a1f0a" }}
          >
            Expert Scientific Advisory Board
          </h2>
          <p
            className="text-[1.15rem] leading-relaxed"
            style={{ color: "rgba(10,31,10,0.65)", fontFamily: "var(--font-dm-sans)" }}
          >
            Our doctor advisors are proven leaders in cardiology, endocrinology, nephrology, psychiatry, and internal medicine. They actively shape and oversee our clinical protocols.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {advisors.map((advisor, i) => (
            <div 
              key={i} 
              className="scroll-anim flex flex-col items-center text-center transform translate-y-10 opacity-0 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative w-[140px] h-[140px] mx-auto mb-6 transform transition-transform duration-300 hover:scale-105">
                <Image 
                  src={advisor.img} 
                  alt={advisor.title} 
                  fill
                  sizes="140px"
                  className="rounded-full object-cover shadow-lg"
                  style={{ border: "4px solid #f6faf3" }}
                />
              </div>
              <h3 
                className="text-xl md:text-2xl font-bold mb-1"
                style={{ fontFamily: "var(--font-playfair)", color: "#0a1f0a" }}
              >
                {advisor.title}
              </h3>
              <p 
                className="text-[0.9rem] uppercase tracking-wide font-semibold"
                style={{ color: "rgba(10,31,10,0.65)", fontFamily: "var(--font-dm-sans)" }}
              >
                {advisor.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
