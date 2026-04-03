"use client";

export default function EmployersSection() {
  return (
    <div
      className="w-full py-10 overflow-hidden bg-white"
      style={{ borderBottom: "1px solid rgba(44,99,44,0.05)" }}
    >
      <div
        className="text-center font-semibold text-[1rem] uppercase tracking-[0.1em] mb-6"
        style={{ color: "#2c632c", fontFamily: "'DM Sans', system-ui, sans-serif" }}
      >
        India's finest organizations entrust TGHC with their employee health
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="flex animate-marquee whitespace-nowrap min-w-full items-center gap-8 md:gap-16 px-4 md:px-8">
          <LogoPill name="ITC Limited" />
          <LogoPill name="Dr. Reddy's Laboratories" />
          <LogoPill name="Growcoms" />
          <LogoPill name="Novozymes" />
          <LogoPill name="TATA Coffee" />
          <LogoPill name="Synthite" />
          
          {/* Duplicates to create seamless looping */}
          <LogoPill name="ITC Limited" />
          <LogoPill name="Dr. Reddy's Laboratories" />
          <LogoPill name="Growcoms" />
          <LogoPill name="Novozymes" />
          <LogoPill name="TATA Coffee" />
          <LogoPill name="Synthite" />
        </div>
      </div>

      <style>{`
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

function LogoPill({ name }: { name: string }) {
  return (
    <span
      className="inline-flex items-center px-6 py-2 md:py-3 rounded-full text-lg md:text-[1.1rem] font-bold shrink-0"
      style={{
        border: "1.5px solid rgba(44,99,44,0.12)",
        color: "#163616",
        background: "#f6faf3",
        fontFamily: "'DM Sans', sans-serif"
      }}
    >
      {name}
    </span>
  );
}
