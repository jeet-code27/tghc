"use client";

import AnimatedButton from "../ui/AnimatedButton";

export default function FooterCTASection() {
  return (
    <section
      className="relative w-full py-20 md:py-32 px-6 flex flex-col items-center text-center overflow-hidden"
      style={{ background: "linear-gradient(to bottom, #163616 0%, #2c632c 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(76,175,80,0.15), transparent 60%)",
        }}
      />
      
      <h2
        className="relative z-10 text-white font-bold leading-tight mb-10 text-[clamp(2.4rem,6vw,4.2rem)]"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        You can change your life.<br />
        Begin your <em style={{ color: "#81c784", fontStyle: "italic", fontWeight: "normal" }}>health journey</em> today.
      </h2>

      <AnimatedButton href="#enroll" variant="accent" className="px-12 text-[1.1rem]">
        Enroll in the Program &nbsp;→
      </AnimatedButton>
    </section>
  );
}
