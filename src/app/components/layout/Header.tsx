"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────
interface DropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

// ─── Nav Data ─────────────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
  {
    label: "Who We Serve",
    dropdown: [
      { label: "Employers & Corporates", href: "/employers", description: "Employee health & wellbeing programs" },
      { label: "Individuals", href: "/individuals", description: "Personal health transformation plans" },
      { label: "Insurance Partners", href: "/insurance", description: "Integrated health outcome solutions" },
      { label: "Healthcare Providers", href: "/providers", description: "Collaborative care partnerships" },
    ],
  },
  {
    label: "What We Do",
    dropdown: [
      { label: "Metabolic Health", href: "/metabolic", description: "Diabetes, prediabetes & weight management" },
      { label: "Cardiovascular Care", href: "/cardiovascular", description: "BP, cholesterol & heart health" },
      { label: "Mind Health", href: "/mind-health", description: "Stress, sleep & mental wellbeing" },
      { label: "Musculoskeletal", href: "/msk", description: "Physiotherapy, yoga & ergonomics" },
      { label: "Women's Health", href: "/womens-health", description: "Hormonal balance & PCOS support" },
      { label: "Digestive Health", href: "/digestive", description: "Gut health & allergy management" },
    ],
  },
  {
    label: "Who We Are",
    dropdown: [
      { label: "Our Story", href: "/about-us", description: "The TGHC mission & approach" },
      { label: "Medical Advisors", href: "/advisors", description: "Our expert panel of doctors" },
      { label: "Science & Research", href: "/science", description: "Published outcomes & evidence base" },
      { label: "Careers", href: "/careers", description: "Join the TGHC team" },
    ],
  },
  {
    label: "Resources",
    dropdown: [
      { label: "Success Stories", href: "/success-stories", description: "Real member transformations" },
      { label: "Resource Center", href: "/insights", description: "Articles, guides & research" },
      { label: "Publications", href: "/publications", description: "Peer-reviewed journal results" },
      { label: "FAQs", href: "/faqs", description: "Common questions answered" },
    ],
  },
];

// ─── Chevron Icon ─────────────────────────────────────────────────────────────
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className="shrink-0 transition-transform duration-200"
      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Dropdown Menu ────────────────────────────────────────────────────────────
function DropdownMenu({ items, isOpen }: { items: DropdownItem[]; isOpen: boolean }) {
  return (
    <div
      role="menu"
      aria-hidden={!isOpen}
      style={{
        position: "absolute",
        top: "calc(100% + 8px)",
        left: "50%",
        transform: isOpen
          ? "translateX(-50%) translateY(0px)"
          : "translateX(-50%) translateY(-6px)",
        minWidth: "260px",
        background: "#FDFAF5",
        border: "1px solid rgba(45,80,22,0.12)",
        borderRadius: "14px",
        boxShadow: "0 8px 32px rgba(28,58,15,0.12), 0 2px 8px rgba(28,58,15,0.06)",
        overflow: "hidden",
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? "auto" : "none",
        transition: "opacity 200ms ease, transform 200ms ease",
        zIndex: 50,
      }}
    >
      <div className="p-1.5 flex flex-col gap-px">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            role="menuitem"
            tabIndex={isOpen ? 0 : -1}
            className="flex flex-col gap-0.5 py-2.5 px-3 no-underline transition-colors duration-200 hover:bg-[#E8F0DC]"
            style={{ borderRadius: "9px" }}
          >
            <span
              className="text-[13.5px] font-medium leading-snug"
              style={{ color: "#1A2010", fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              {item.label}
            </span>
            {item.description && (
              <span
                className="text-[11.5px] leading-snug"
                style={{ color: "#6B7A5A", fontFamily: "'DM Sans', system-ui, sans-serif" }}
              >
                {item.description}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── Main Header ──────────────────────────────────────────────────────────────
export default function TGHCHeader() {
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        headerRef.current && !headerRef.current.contains(e.target as Node) &&
        navRef.current && !navRef.current.contains(e.target as Node)
      ) {
        setActiveNav(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const onMouseEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveNav(label);
  };

  const onMouseLeave = () => {
    closeTimer.current = setTimeout(() => setActiveNav(null), 120);
  };

  return (
    <>
      <header
        ref={headerRef}
        role="banner"
        className="fixed top-0 left-0 right-0 z-50 h-[76px] flex items-center transition-all duration-300"
        style={{
          background: scrolled ? "rgba(253,250,245,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled
            ? "0 1px 0 rgba(45,80,22,0.12), 0 4px 24px rgba(28,58,15,0.07)"
            : "none",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 w-full flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            aria-label="TGHC Home"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 no-underline shrink-0"
          >
            <div
              className="w-10 h-10 flex items-center justify-center shrink-0"
              style={{ background: "#2D5016", borderRadius: "10px" }}
            >
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 3C6.134 3 3 6.134 3 10s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7z"
                  fill="#E8F0DC"
                  opacity=".3"
                />
                <path
                  d="M10 5v5l3 3"
                  stroke="#E8F0DC"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="10" r="1.5" fill="#7BB344" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-[18px] font-bold tracking-tight"
                style={{
                  color: "#2D5016",
                  fontFamily: "'Playfair Display', Georgia, serif",
                }}
              >
                TGHC
              </span>
              <span
                className="text-[9.5px] font-semibold uppercase mt-[2px]"
                style={{
                  color: "#4A7C2F",
                  letterSpacing: "0.08em",
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                }}
              >
                Whole-Person Health
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <ul role="menubar" className="flex items-center gap-1 m-0 p-0 list-none">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative" role="none">
                  <button
                    role="menuitem"
                    aria-haspopup="true"
                    aria-expanded={activeNav === item.label}
                    onMouseEnter={() => onMouseEnter(item.label)}
                    onMouseLeave={onMouseLeave}
                    onClick={() =>
                      setActiveNav(activeNav === item.label ? null : item.label)
                    }
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-[14.5px] font-medium border-0 cursor-pointer whitespace-nowrap transition-colors duration-200"
                    style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      background: activeNav === item.label ? "#E8F0DC" : "transparent",
                      color: activeNav === item.label ? "#2D5016" : "#1A2010",
                    }}
                  >
                    {item.label}
                    <ChevronIcon open={activeNav === item.label} />
                  </button>

                  {item.dropdown && (
                    <div
                      onMouseEnter={() => onMouseEnter(item.label)}
                      onMouseLeave={onMouseLeave}
                    >
                      <DropdownMenu
                        items={item.dropdown}
                        isOpen={activeNav === item.label}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href="https://member.tghclinic.com/#/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-[9px] text-[14px] font-semibold no-underline whitespace-nowrap rounded-lg transition-colors duration-200"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                color: "#2D5016",
                border: "1.5px solid rgba(45,80,22,0.25)",
              }}
              onMouseEnter={(e) => {
                 e.currentTarget.style.backgroundColor = "#E8F0DC";
                 e.currentTarget.style.borderColor = "rgba(45,80,22,0.4)";
              }}
              onMouseLeave={(e) => {
                 e.currentTarget.style.backgroundColor = "transparent";
                 e.currentTarget.style.borderColor = "rgba(45,80,22,0.25)";
              }}
            >
              Log In
            </a>
            <a
              href="#contact"
              className="px-5 py-[10px] text-[14px] font-semibold text-white no-underline whitespace-nowrap rounded-lg transition-all duration-150 transform active:scale-95 shadow-sm"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                background: "#2D5016",
              }}
              onMouseEnter={(e) => {
                 e.currentTarget.style.backgroundColor = "#1A2010";
              }}
              onMouseLeave={(e) => {
                 e.currentTarget.style.backgroundColor = "#2D5016";
              }}
            >
              Request A Call
            </a>
          </div>

          {/* Hamburger — mobile only */}
          <div className="flex items-center lg:hidden">
             <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex flex-col justify-center items-center gap-[6px] w-12 h-12 bg-transparent border-0 cursor-pointer p-2 rounded-lg transition-colors duration-200 z-[60]"
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#E8F0DC"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
            >
              <span
                className="block w-[22px] rounded-sm transition-all duration-300 origin-center"
                style={{
                  height: "2px",
                  background: "#2D5016",
                  transform: mobileOpen ? "translateY(8px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block w-[22px] rounded-sm transition-all duration-300"
                style={{
                  height: "2px",
                  background: "#2D5016",
                  opacity: mobileOpen ? 0 : 1,
                  transform: mobileOpen ? "scaleX(0)" : "none",
                }}
              />
              <span
                className="block w-[22px] rounded-sm transition-all duration-300 origin-center"
                style={{
                  height: "2px",
                  background: "#2D5016",
                  transform: mobileOpen ? "translateY(-8px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <nav
        id="mobile-menu"
        ref={navRef}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className="fixed inset-0 z-40 lg:hidden overflow-y-auto pt-[86px] pb-10 px-6 flex flex-col"
        style={{
          background: "#FDFAF5",
          transform: mobileOpen ? "translateY(0)" : "translateY(-100%)",
          opacity: mobileOpen ? 1 : 0,
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease",
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        <div className="flex flex-col mt-4 gap-1">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              className="py-1"
              style={{ borderBottom: "1px solid rgba(45,80,22,0.08)" }}
            >
              <button
                aria-expanded={mobileExpanded === item.label}
                onClick={() =>
                  setMobileExpanded(
                    mobileExpanded === item.label ? null : item.label
                  )
                }
                className="flex items-center justify-between w-full py-4 px-2 text-[17.5px] font-medium bg-transparent border-0 cursor-pointer text-left transition-colors duration-200"
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  color: "#1A2010",
                }}
              >
                {item.label}
                <ChevronIcon open={mobileExpanded === item.label} />
              </button>

              {item.dropdown && (
                <div
                  className="overflow-hidden"
                  style={{
                    maxHeight: mobileExpanded === item.label ? "600px" : "0",
                    transition: "max-height 300ms ease",
                  }}
                >
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      tabIndex={mobileExpanded === item.label ? 0 : -1}
                      onClick={() => setMobileOpen(false)}
                      className="flex flex-col gap-0.5 py-3 px-3 pl-5 my-1 rounded-xl no-underline transition-colors duration-200 hover:bg-[#E8F0DC]"
                    >
                      <span
                        className="text-[15px] font-medium"
                        style={{
                          color: "#1A2010",
                          fontFamily: "'DM Sans', system-ui, sans-serif",
                        }}
                      >
                        {sub.label}
                      </span>
                      {sub.description && (
                        <span
                          className="text-[12.5px]"
                          style={{
                            color: "#6B7A5A",
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                          }}
                        >
                          {sub.description}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="flex flex-col gap-3 mt-10">
          <a
            href="https://member.tghclinic.com/#/login"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block text-center py-3.5 px-4 text-[16px] font-semibold no-underline rounded-xl transition-colors duration-200"
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              color: "#2D5016",
              border: "1.5px solid rgba(45,80,22,0.25)",
              background: "transparent",
            }}
          >
            Log In
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center py-3.5 px-4 text-[16px] font-semibold text-white no-underline rounded-xl shadow-md"
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              background: "#2D5016",
            }}
          >
            Request A Call
          </a>
        </div>
      </nav>
    </>
  );
}