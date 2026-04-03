"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import AnimatedButton from "../ui/AnimatedButton";

type MenuKey = "what-we-do" | "who-we-serve" | "who-we-are" | "resources" | null;

// ─── Chevron ─────────────────────────────────────────────────────────────────
function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none"
      className="shrink-0 transition-transform duration-200"
      style={{ transform: open ? "rotate(180deg)" : "none" }}>
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Shared dropdown shell ────────────────────────────────────────────────────
function MegaShell({
  isOpen, align = "left", width = 660, children
}: {
  isOpen: boolean;
  align?: "left" | "right" | "center";
  width?: number;
  children: React.ReactNode;
}) {
  const alignStyle: React.CSSProperties =
    align === "center" ? { left: "50%", transform: isOpen ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(-10px)" } :
    align === "right"  ? { right: 0,    transform: isOpen ? "translateY(0)" : "translateY(-10px)" } :
                         { left: 0,     transform: isOpen ? "translateY(0)" : "translateY(-10px)" };

  return (
    <div
      role="menu"
      aria-hidden={!isOpen}
      style={{
        position: "absolute",
        top: "calc(100% + 10px)",
        width: `min(${width}px, 94vw)`,
        background: "#FDFAF5",
        border: "1px solid rgba(45,80,22,0.1)",
        borderRadius: "20px",
        boxShadow: "0 24px 64px rgba(10,31,10,0.14), 0 4px 16px rgba(10,31,10,0.06)",
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? "auto" : "none",
        transition: "opacity 220ms ease, transform 220ms ease",
        zIndex: 50,
        overflow: "hidden",
        ...alignStyle,
      }}
    >
      {children}
    </div>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] mb-3"
      style={{ color: "rgba(10,31,10,0.35)", fontFamily: "var(--font-dm-sans)" }}>
      {children}
    </p>
  );
}

// ─── Link row with optional desc ─────────────────────────────────────────────
function NavLink({ href, label, desc, isOpen }: { href: string; label: string; desc?: string; isOpen: boolean }) {
  return (
    <Link href={href} role="menuitem" tabIndex={isOpen ? 0 : -1}
      className="group flex flex-col gap-0.5 py-2.5 px-3 rounded-xl no-underline transition-colors hover:bg-[#E8F0DC]">
      <span className="text-[13.5px] font-semibold group-hover:text-[#163616] transition-colors"
        style={{ color: "#1A2010", fontFamily: "var(--font-dm-sans)" }}>{label}</span>
      {desc && <span className="text-[11.5px]"
        style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>{desc}</span>}
    </Link>
  );
}

// ─── Featured card (right panel) ─────────────────────────────────────────────
function FeaturedCard({ href, image, title, sub, isOpen }: { href: string; image: string; title: string; sub: string; isOpen: boolean }) {
  return (
    <Link href={href} role="menuitem" tabIndex={isOpen ? 0 : -1}
      className="group flex items-center gap-3 p-2.5 rounded-[14px] no-underline transition-all hover:bg-[#E8F0DC]">
      <div style={{ position: "relative", width: 64, height: 64, borderRadius: 10, overflow: "hidden", flexShrink: 0 }}>
        <Image src={image} alt={title} width={64} height={64}
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0a]/40 to-transparent" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[12.5px] font-semibold leading-snug mb-0.5 group-hover:text-[#163616] transition-colors"
          style={{ color: "#1A2010", fontFamily: "var(--font-dm-sans)" }}>{title}</p>
        <p className="text-[11px] leading-snug"
          style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>{sub}</p>
      </div>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1 group-hover:translate-x-0 duration-200">
        <path d="M3 7h8M7 3l4 4-4 4" stroke="#163616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

// ─── MEGA: What We Do (4 service image cards) ─────────────────────────────────
function WhatWeDoMega({ isOpen }: { isOpen: boolean }) {
  const services = [
    { title: "24×7 Online Clinic Platform", desc: "Instant doctor & coach access, anytime.", href: "/services/online-clinic", image: "/images/online-platform.jpg", tag: "Digital Health" },
    { title: "Health Transformation Program", desc: "Root-cause reversal of chronic disorders.", href: "/services/health-transformation", image: "/images/yog-girl.jpg", tag: "Root-Cause" },
    { title: "Onsite Clinic Setup", desc: "Full clinic operated at your workplace.", href: "/services/onsite-clinic", image: "/images/onsite-clinic-setup.jpg", tag: "Workplace Care" },
    { title: "Onsite Health Camps", desc: "Periodic screening for your whole workforce.", href: "/services/onsite-camps", image: "/images/onsite-health-camp.jpg", tag: "Preventive" },
  ];

  return (
    <MegaShell isOpen={isOpen} align="center" width={840}>
      {/* Top strip */}
      <div className="px-6 pt-5 pb-3.5 flex items-center justify-between"
        style={{ borderBottom: "1px solid rgba(45,80,22,0.07)" }}>
        <div>
          <SectionLabel>Our Services</SectionLabel>
          <p className="text-[0.8rem]" style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)", marginTop: "-6px" }}>
            Four integrated pillars of workforce health
          </p>
        </div>
        <Link href="/services" className="text-[0.78rem] font-semibold no-underline hover:text-[#163616] transition-colors flex items-center gap-1"
          style={{ color: "rgba(10,31,10,0.45)", fontFamily: "var(--font-dm-sans)" }}>
          All services →
        </Link>
      </div>

      {/* 4-column cards — desktop */}
      <div className="hidden sm:grid grid-cols-4 gap-1.5 p-4">
        {services.map((s) => (
          <Link key={s.href} href={s.href} role="menuitem" tabIndex={isOpen ? 0 : -1}
            className="group flex flex-col rounded-[14px] overflow-hidden no-underline transition-all duration-200 hover:bg-[#EDF3E4] hover:-translate-y-0.5">
            <div className="relative w-full h-[108px] rounded-[10px] overflow-hidden m-1" style={{ width: "calc(100% - 8px)" }}>
              <Image src={s.image} alt={s.title} fill sizes="200px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0a]/60 to-transparent" />
              <span className="absolute top-2 left-2 text-[0.58rem] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                style={{ background: "rgba(10,31,10,0.65)", color: "#a5d6a7", fontFamily: "var(--font-dm-sans)" }}>
                {s.tag}
              </span>
            </div>
            <div className="px-3 pb-3 pt-1.5">
              <p className="font-semibold text-[12.5px] leading-snug mb-1 group-hover:text-[#163616] transition-colors"
                style={{ color: "#1A2010", fontFamily: "var(--font-dm-sans)" }}>{s.title}</p>
              <p className="text-[11px] leading-relaxed"
                style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* 2-column on small screens inside dropdown */}
      <div className="grid sm:hidden grid-cols-2 gap-2 p-3">
        {services.map((s) => (
          <Link key={s.href} href={s.href} role="menuitem" tabIndex={isOpen ? 0 : -1}
            className="group flex flex-col rounded-[12px] overflow-hidden no-underline hover:bg-[#EDF3E4]">
            <div className="relative w-full h-[80px] rounded-[8px] overflow-hidden mb-1.5">
              <Image src={s.image} alt={s.title} fill sizes="150px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0a]/60 to-transparent" />
            </div>
            <p className="text-[11.5px] font-semibold px-1 pb-2 leading-snug group-hover:text-[#163616]"
              style={{ color: "#1A2010", fontFamily: "var(--font-dm-sans)" }}>{s.title}</p>
          </Link>
        ))}
      </div>

      {/* Bottom CTA strip */}
      <div className="px-5 py-3 flex items-center gap-3 flex-wrap"
        style={{ background: "#EDF3E4", borderTop: "1px solid rgba(45,80,22,0.07)" }}>
        <span className="text-[0.78rem]" style={{ color: "rgba(10,31,10,0.55)", fontFamily: "var(--font-dm-sans)" }}>
          Ready to build a healthier workforce?
        </span>
        <Link href="#contact" className="text-[0.78rem] font-bold no-underline hover:text-[#163616] transition-colors"
          style={{ color: "#2c632c", fontFamily: "var(--font-dm-sans)" }}>
          Book a free discovery call →
        </Link>
      </div>
    </MegaShell>
  );
}

// ─── MEGA: Who We Serve ────────────────────────────────────────────────────────
function WhoWeServeMega({ isOpen }: { isOpen: boolean }) {
  return (
    <MegaShell isOpen={isOpen} align="left" width={720}>
      <div className="flex">
        {/* Left links */}
        <div className="flex-1 p-5" style={{ borderRight: "1px solid rgba(45,80,22,0.07)" }}>
          <SectionLabel>Who We Serve</SectionLabel>
          <p className="text-[0.78rem] mb-4 -mt-1" style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>
            Tailored programs for every stakeholder
          </p>
          <div className="flex flex-col gap-0.5">
            <NavLink href="/employers" label="Employers & Corporates" desc="Workforce health & benefits programs" isOpen={isOpen} />
            <NavLink href="/individuals" label="Individuals" desc="Personal health transformation plans" isOpen={isOpen} />
            <NavLink href="/insurance" label="Insurance Partners" desc="Integrated health outcome solutions" isOpen={isOpen} />
            <NavLink href="/providers" label="Healthcare Providers" desc="Collaborative care partnerships" isOpen={isOpen} />
          </div>
          <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(45,80,22,0.07)" }}>
            <Link href="#contact" className="text-[0.8rem] font-bold no-underline hover:text-[#163616] transition-colors"
              style={{ color: "#2c632c", fontFamily: "var(--font-dm-sans)" }}>
              Talk to our team →
            </Link>
          </div>
        </div>

        {/* Right featured */}
        <div style={{ width: 280, flexShrink: 0 }} className="p-5 flex flex-col gap-2">
          <SectionLabel>Featured</SectionLabel>
          <FeaturedCard href="/success-stories" image="/images/happy-employ.avif"
            title="How FMCG Giant Cut Insurance Costs by 15%"
            sub="Case study — 10,000+ employees" isOpen={isOpen} />
          <FeaturedCard href="/employers" image="/images/george.avif"
            title="The Corporate HR Guide to Employee Health ROI"
            sub="Download free resource" isOpen={isOpen} />
        </div>
      </div>
    </MegaShell>
  );
}

// ─── MEGA: Who We Are ─────────────────────────────────────────────────────────
function WhoWeAreMega({ isOpen }: { isOpen: boolean }) {
  return (
    <MegaShell isOpen={isOpen} align="left" width={720}>
      <div className="flex">
        {/* Left links */}
        <div className="flex-1 p-5" style={{ borderRight: "1px solid rgba(45,80,22,0.07)" }}>
          <SectionLabel>About TGHC</SectionLabel>
          <p className="text-[0.78rem] mb-4 -mt-1" style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>
            India&apos;s most evidence-based health company
          </p>
          <div className="flex flex-col gap-0.5">
            <NavLink href="/about-us" label="Our Story" desc="The TGHC mission & clinical approach" isOpen={isOpen} />
            <NavLink href="/advisors" label="Medical Advisors" desc="MDs, researchers & nutrition scientists" isOpen={isOpen} />
            <NavLink href="/science" label="Science & Research" desc="Published outcomes & evidence base" isOpen={isOpen} />
            <NavLink href="/careers" label="Careers" desc="Join the TGHC clinical team" isOpen={isOpen} />
          </div>
        </div>

        {/* Right featured */}
        <div style={{ width: 280, flexShrink: 0 }} className="p-5 flex flex-col gap-2">
          <SectionLabel>Featured</SectionLabel>
          <FeaturedCard href="/publications" image="/images/sanjeev.avif"
            title="International Journal Publication"
            sub="TGHC outcomes peer-reviewed & published" isOpen={isOpen} />
          <FeaturedCard href="/advisors" image="/images/girl.avif"
            title="Meet our Medical Advisory Board"
            sub="10+ leading clinical experts" isOpen={isOpen} />
        </div>
      </div>
    </MegaShell>
  );
}

// ─── MEGA: Resources ─────────────────────────────────────────────────────────
function ResourcesMega({ isOpen }: { isOpen: boolean }) {
  return (
    <MegaShell isOpen={isOpen} align="right" width={720}>
      <div className="flex">
        {/* Left links */}
        <div className="flex-1 p-5" style={{ borderRight: "1px solid rgba(45,80,22,0.07)" }}>
          <SectionLabel>Explore</SectionLabel>
          <p className="text-[0.78rem] mb-4 -mt-1" style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>
            Research, guides & real-world outcomes
          </p>
          <div className="flex flex-col gap-0.5">
            <NavLink href="/success-stories" label="Success Stories" desc="Real member transformations" isOpen={isOpen} />
            <NavLink href="/insights" label="Resource Center" desc="Articles, guides & research" isOpen={isOpen} />
            <NavLink href="/publications" label="Publications" desc="Peer-reviewed journal results" isOpen={isOpen} />
            <NavLink href="/faqs" label="FAQs" desc="Common questions answered" isOpen={isOpen} />
          </div>
        </div>

        {/* Right featured */}
        <div style={{ width: 280, flexShrink: 0 }} className="p-5 flex flex-col gap-2">
          <SectionLabel>Latest</SectionLabel>
          <FeaturedCard href="/publications" image="/images/boy.jpg"
            title="Employee Health Report 2025"
            sub="Insights from 10,000+ members" isOpen={isOpen} />
          <FeaturedCard href="/success-stories" image="/images/happy-family.jpg"
            title="Reversing Metabolic Syndrome — Case Study"
            sub="Tech enterprise, 92% success rate" isOpen={isOpen} />
        </div>
      </div>
    </MegaShell>
  );
}

// ─── Mobile Accordion ─────────────────────────────────────────────────────────
function MobileAccordion({ label, expanded, onToggle, children }: {
  label: string; expanded: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div style={{ borderBottom: "1px solid rgba(45,80,22,0.08)" }}>
      <button onClick={onToggle}
        className="flex items-center justify-between w-full py-4 px-2 text-[17px] font-medium bg-transparent border-0 cursor-pointer text-left transition-colors"
        style={{ fontFamily: "var(--font-dm-sans)", color: expanded ? "#163616" : "#1A2010" }}>
        {label}
        <Chevron open={expanded} />
      </button>
      <div className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: expanded ? "800px" : "0" }}>
        {children}
      </div>
    </div>
  );
}

// ─── Mobile sub-link ──────────────────────────────────────────────────────────
function MobileLink({ href, label, desc, image, onClose }: {
  href: string; label: string; desc?: string; image?: string; onClose: () => void;
}) {
  return (
    <Link href={href} onClick={onClose}
      className="flex items-center gap-3 py-2.5 px-4 rounded-xl no-underline hover:bg-[#E8F0DC] transition-colors group">
      {image && (
        <div style={{ width: 40, height: 40, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
          <Image src={image} alt={label} width={40} height={40}
            className="object-cover w-full h-full" style={{ width: 40, height: 40 }} />
        </div>
      )}
      <div>
        <p className="text-[14.5px] font-medium group-hover:text-[#163616] transition-colors"
          style={{ color: "#1A2010", fontFamily: "var(--font-dm-sans)" }}>{label}</p>
        {desc && <p className="text-[12px]" style={{ color: "rgba(10,31,10,0.5)", fontFamily: "var(--font-dm-sans)" }}>{desc}</p>}
      </div>
    </Link>
  );
}

// ─── Main Header ──────────────────────────────────────────────────────────────
export default function TGHCHeader() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [annIdx, setAnnIdx] = useState(0);
  const [annVisible, setAnnVisible] = useState(true);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announcements = [
    { text: "Best-in-Class Outcomes: TGHC's results are published in an international journal.", link: "/publications", cta: "Read Publication →" },
    { text: "New: 24×7 Online Clinic now available for your entire workforce — zero setup cost.", link: "/services/online-clinic", cta: "Explore Platform →" },
    { text: "Trusted by 10,000+ employees across India's leading companies.", link: "#contact", cta: "Get a Demo →" },
    { text: "TGHC's holistic approach: 91% of chronic condition employees improved in 6 months.", link: "/success-stories", cta: "See Results →" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnVisible(false);
      setTimeout(() => {
        setAnnIdx((prev) => (prev + 1) % announcements.length);
        setAnnVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, [announcements.length]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const open = (key: MenuKey) => { if (closeTimer.current) clearTimeout(closeTimer.current); setActiveMenu(key); };
  const close = () => { closeTimer.current = setTimeout(() => setActiveMenu(null), 140); };
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 z-[100] transition-transform duration-300 ${scrolled ? "-translate-y-[40px]" : "translate-y-0"}`}>

        {/* Announcement Strip — rotating */}
        <div className="w-full h-[40px] flex items-center justify-center gap-2 px-4 overflow-hidden"
          style={{ background: "#0a1f0a", fontFamily: "var(--font-dm-sans)" }}>
          <span
            className="hidden md:inline text-[0.75rem] font-medium transition-all duration-400"
            style={{
              color: "rgba(232,240,220,0.7)",
              opacity: annVisible ? 1 : 0,
              transform: annVisible ? "translateY(0)" : "translateY(6px)",
              transition: "opacity 350ms ease, transform 350ms ease",
            }}>
            {announcements[annIdx].text}
          </span>
          <Link
            href={announcements[annIdx].link}
            className="text-[0.78rem] font-bold no-underline hover:opacity-80 transition-opacity shrink-0"
            style={{
              color: "#81c784",
              opacity: annVisible ? 1 : 0,
              transition: "opacity 350ms ease",
            }}>
            {announcements[annIdx].cta}
          </Link>
        </div>

        {/* Main Header */}
        <header style={{
          background: "rgba(253,250,245,0.98)", backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)", boxShadow: "0 1px 0 rgba(45,80,22,0.1)",
        }}>
          <div className="max-w-[1240px] mx-auto px-5 lg:px-10 h-[72px] lg:h-[76px] flex items-center justify-between">

            {/* Logo */}
            <Link href="/" aria-label="TGHC Home" onClick={closeMobile}
              className="flex items-center gap-2.5 no-underline shrink-0">
              <div className="w-9 h-9 rounded-[9px] flex items-center justify-center" style={{ background: "#2D5016" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3C6.134 3 3 6.134 3 10s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7z" fill="#E8F0DC" opacity=".3" />
                  <path d="M10 5v5l3 3" stroke="#E8F0DC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="10" cy="10" r="1.5" fill="#7BB344" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[18px] font-bold tracking-tight" style={{ color: "#2D5016", fontFamily: "var(--font-playfair)" }}>TGHC</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.08em] mt-[2px]" style={{ color: "#4A7C2F", fontFamily: "var(--font-dm-sans)" }}>Whole-Person Health</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center flex-1 justify-center mx-6">
              <ul className="flex items-center gap-0.5 list-none m-0 p-0">
                {(["who-we-serve", "what-we-do", "who-we-are", "resources"] as MenuKey[]).map((key) => (
                  <li key={key!} className="relative" onMouseEnter={() => open(key)} onMouseLeave={close}>
                    <button
                      aria-haspopup="true" aria-expanded={activeMenu === key}
                      onClick={() => setActiveMenu(activeMenu === key ? null : key)}
                      className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-[14px] font-medium border-0 cursor-pointer whitespace-nowrap transition-all duration-200"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        background: activeMenu === key ? "#E8F0DC" : "transparent",
                        color: activeMenu === key ? "#163616" : "#1A2010",
                      }}
                    >
                      {{ "who-we-serve": "Who We Serve", "what-we-do": "What We Do", "who-we-are": "Who We Are", "resources": "Resources" }[key!]}
                      <Chevron open={activeMenu === key} />
                    </button>

                    <div onMouseEnter={() => open(key)} onMouseLeave={close}>
                      {key === "what-we-do"   && <WhatWeDoMega    isOpen={activeMenu === "what-we-do"} />}
                      {key === "who-we-serve" && <WhoWeServeMega  isOpen={activeMenu === "who-we-serve"} />}
                      {key === "who-we-are"   && <WhoWeAreMega    isOpen={activeMenu === "who-we-are"} />}
                      {key === "resources"    && <ResourcesMega   isOpen={activeMenu === "resources"} />}
                    </div>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <AnimatedButton href="https://member.tghclinic.com/#/login" variant="outline" className="h-10 text-[13.5px] px-5">
                Log In
              </AnimatedButton>
              <AnimatedButton href="#contact" variant="accent" className="h-10 text-[13.5px] px-5">
                Request A Call
              </AnimatedButton>
            </div>

            {/* Hamburger */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col justify-center items-center gap-[5px] w-11 h-11 border-0 bg-transparent cursor-pointer rounded-xl"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#E8F0DC"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} className="block rounded-sm transition-all duration-300" style={{
                  width: "22px", height: "2px", background: "#2D5016",
                  transform: mobileOpen ? (i === 0 ? "translateY(7px) rotate(45deg)" : i === 2 ? "translateY(-7px) rotate(-45deg)" : "scaleX(0)") : "none",
                  opacity: mobileOpen && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </header>
      </div>

      {/* ── Mobile Menu ─────────────────────────────────────────────────────── */}
      <nav id="mobile-menu" aria-hidden={!mobileOpen}
        className="fixed inset-0 z-[90] lg:hidden overflow-y-auto flex flex-col pt-[116px] pb-10 px-5"
        style={{
          background: "#FDFAF5",
          transform: mobileOpen ? "translateY(0)" : "translateY(-102%)",
          opacity: mobileOpen ? 1 : 0,
          transition: "transform 420ms cubic-bezier(0.16,1,0.3,1), opacity 300ms ease",
          pointerEvents: mobileOpen ? "auto" : "none",
        }}>

        {/* Who We Serve */}
        <MobileAccordion label="Who We Serve" expanded={mobileExpanded === "wws"} onToggle={() => setMobileExpanded(mobileExpanded === "wws" ? null : "wws")}>
          <div className="pb-3 flex flex-col gap-0.5">
            <MobileLink href="/employers" label="Employers & Corporates" desc="Workforce health & benefits" onClose={closeMobile} />
            <MobileLink href="/individuals" label="Individuals" desc="Personal health transformation" onClose={closeMobile} />
            <MobileLink href="/insurance" label="Insurance Partners" desc="Integrated health outcomes" onClose={closeMobile} />
            <MobileLink href="/providers" label="Healthcare Providers" desc="Collaborative care partnerships" onClose={closeMobile} />
          </div>
        </MobileAccordion>

        {/* What We Do — 2x2 image grid on mobile */}
        <MobileAccordion label="What We Do" expanded={mobileExpanded === "wwd"} onToggle={() => setMobileExpanded(mobileExpanded === "wwd" ? null : "wwd")}>
          <div className="px-2 pb-4">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {[
                { label: "24×7 Online Clinic", href: "/services/online-clinic", image: "/images/online-platform.jpg" },
                { label: "Health Transformation", href: "/services/health-transformation", image: "/images/yog-girl.jpg" },
                { label: "Onsite Clinic Setup", href: "/services/onsite-clinic", image: "/images/onsite-clinic-setup.jpg" },
                { label: "Onsite Health Camps", href: "/services/onsite-camps", image: "/images/onsite-health-camp.jpg" },
              ].map((s) => (
                <Link key={s.href} href={s.href} onClick={closeMobile}
                  className="group relative rounded-[12px] overflow-hidden no-underline"
                  style={{ display: "block", height: "100px" }}>
                  <Image src={s.image} alt={s.label} fill sizes="160px" className="object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,31,10,0.85) 0%, rgba(10,31,10,0.2) 60%, transparent 100%)" }} />
                  <p className="absolute bottom-2 left-2 right-2 text-[11.5px] font-semibold text-white leading-snug"
                    style={{ fontFamily: "var(--font-dm-sans)" }}>{s.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </MobileAccordion>

        {/* Who We Are */}
        <MobileAccordion label="Who We Are" expanded={mobileExpanded === "wwa"} onToggle={() => setMobileExpanded(mobileExpanded === "wwa" ? null : "wwa")}>
          <div className="pb-3 flex flex-col gap-0.5">
            <MobileLink href="/about-us" label="Our Story" desc="The TGHC mission & approach" onClose={closeMobile} />
            <MobileLink href="/advisors" label="Medical Advisors" desc="Our expert panel of doctors" onClose={closeMobile} />
            <MobileLink href="/science" label="Science & Research" desc="Published outcomes" onClose={closeMobile} />
            <MobileLink href="/careers" label="Careers" desc="Join the TGHC team" onClose={closeMobile} />
          </div>
        </MobileAccordion>

        {/* Resources */}
        <MobileAccordion label="Resources" expanded={mobileExpanded === "res"} onToggle={() => setMobileExpanded(mobileExpanded === "res" ? null : "res")}>
          <div className="pb-3 flex flex-col gap-0.5">
            <MobileLink href="/success-stories" label="Success Stories" desc="Real member transformations" onClose={closeMobile} />
            <MobileLink href="/insights" label="Resource Center" desc="Articles, guides & research" onClose={closeMobile} />
            <MobileLink href="/publications" label="Publications" desc="Peer-reviewed journal results" onClose={closeMobile} />
            <MobileLink href="/faqs" label="FAQs" desc="Common questions answered" onClose={closeMobile} />
          </div>
        </MobileAccordion>

        {/* Mobile CTAs */}
        <div className="flex flex-col gap-3 mt-8">
          <a href="https://member.tghclinic.com/#/login" onClick={closeMobile}
            className="text-center py-3.5 text-[16px] font-semibold no-underline rounded-full transition-colors"
            style={{ fontFamily: "var(--font-dm-sans)", color: "#163616", border: "2px solid rgba(22,54,22,0.28)", display: "block" }}>
            Log In
          </a>
          <a href="#contact" onClick={closeMobile}
            className="text-center py-3.5 text-[16px] font-semibold text-white no-underline rounded-full"
            style={{ fontFamily: "var(--font-dm-sans)", background: "#c97a10", display: "block" }}>
            Request A Call
          </a>
        </div>
      </nav>
    </>
  );
}