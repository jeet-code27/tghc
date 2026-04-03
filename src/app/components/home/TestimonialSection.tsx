"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const testimonials = [
  {
    quote: "HbA1c reduced from 9 to 6.9. Better sleep quality. Started doing Yoga every day. Completely stopped all insulin injections. Eliminated episodes of hypoglycemia. Reduced bad cholesterols by 40%. Brain fog gone! Lost weight and reduced waist circumference.",
    img: "/images/yog-girl.jpg",
    name: "Reversed Diabetes",
    role: "TGHC Community Member"
  },
  {
    quote: "As a former GM of HR at ITC Limited, Group Head and Divisional CEO, I always felt the need to engage my team members on genuine outcomes-led wellbeing programs. TGHC has filled that gap in a way that delivers both health outcomes and employee engagement.",
    img: "/images/sanjeev.avif",
    name: "Sanjiv Rangrass",
    role: "Former Division CEO, ITC Limited"
  },
  {
    quote: "Our journey with TGHC started with our personal health. TGHC is now adopted by the entire team. The rigour with which the TGHC team drives engagement & awareness is outstanding. Their omnichannel model is what is unique about them.",
    img: "/images/george.avif",
    name: "George Kurian",
    role: "CEO, Growcoms"
  }
];

export default function TestimonialSection() {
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
      id="testimonials" 
      className="w-full py-20 md:py-32"
      style={{ background: "linear-gradient(to bottom, #050e05 0%, #163616 100%)" }}
    >
      <div className="max-w-[1240px] mx-auto px-6">
        
        <h2
          className="scroll-anim font-bold text-center text-white mb-16 transform translate-y-12 opacity-0 transition-all duration-700 ease-out"
          style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2.4rem, 5vw, 3.6rem)" }}
        >
          Stories of Transformation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="scroll-anim relative p-10 rounded-[24px] transform translate-y-12 opacity-0 transition-all duration-700 hover:-translate-y-2"
              style={{ 
                background: "rgba(255,255,255,0.03)", 
                border: "1px solid rgba(255,255,255,0.08)",
                transitionDelay: `${i * 150}ms`
              }}
            >
              {/* Quote mark decorator */}
              <div 
                className="absolute top-4 left-6 leading-none select-none opacity-5"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "6rem", color: "white" }}
              >
                "
              </div>
              
              <p 
                className="relative z-10 text-[1.05rem] md:text-[1.1rem] leading-relaxed italic mb-10"
                style={{ color: "rgba(255,255,255,0.9)", fontFamily: "var(--font-dm-sans)" }}
              >
                "{t.quote}"
              </p>
              
              <div className="relative z-10 flex items-center gap-4 mt-auto">
                <Image 
                  src={t.img} 
                  alt={t.name}
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                  style={{ border: "2px solid rgba(255,255,255,0.2)" }}
                />
                <div>
                  <h4 className="font-bold text-[1.1rem] text-white" style={{ fontFamily: "var(--font-dm-sans)" }}>{t.name}</h4>
                  <p className="font-semibold text-[0.85rem] uppercase tracking-wide" style={{ color: "#a5d6a7", fontFamily: "var(--font-dm-sans)" }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
