import Link from "next/link";
import { ReactNode } from "react";

interface AnimatedButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "accent" | "outline" | "light" | "ghost-dark";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

/**
 * TGHC Animated Liquid-Fill Button
 *
 * The trick: the FILL is always the OPPOSITE/CONTRAST color — not same family.
 * This creates the "whoa" moment that makes the animation pop.
 *
 * variant="primary"    → deep green bg,  WHITE liquid fill, text → green on hover
 * variant="accent"     → amber bg,        WHITE liquid fill, text → amber on hover
 * variant="outline"    → transparent,      deep green fill,  text → white on hover
 * variant="light"      → white bg,         deep green fill,  text → white on hover
 * variant="ghost-dark" → dark bg,          white fill,       text → dark on hover
 */
export default function AnimatedButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: AnimatedButtonProps) {

  const variants = {
    primary: {
      outer: "bg-[#163616] text-white hover:shadow-[0_10px_30px_rgba(22,54,22,0.4)] border-0",
      fill: "bg-white",
      label: "text-white group-hover:text-[#163616]",
    },
    accent: {
      outer: "bg-[#c97a10] text-white hover:shadow-[0_10px_30px_rgba(201,122,16,0.4)] border-0",
      fill: "bg-white",
      label: "text-white group-hover:text-[#c97a10]",
    },
    outline: {
      outer: "bg-transparent text-[#163616] border-2 border-[#163616] hover:shadow-[0_8px_24px_rgba(22,54,22,0.18)]",
      fill: "bg-[#163616]",
      label: "text-[#163616] group-hover:text-white",
    },
    light: {
      outer: "bg-white text-[#163616] hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)] border-0",
      fill: "bg-[#163616]",
      label: "text-[#163616] group-hover:text-white",
    },
    "ghost-dark": {
      outer: "bg-[rgba(255,255,255,0.08)] text-white border border-[rgba(255,255,255,0.2)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]",
      fill: "bg-white",
      label: "text-white group-hover:text-[#163616]",
    },
  };

  const v = variants[variant];
  const baseClass = `group relative overflow-hidden rounded-full px-8 h-[52px] font-semibold text-[1rem] inline-flex items-center justify-center gap-2 cursor-pointer outline-none select-none whitespace-nowrap transition-shadow duration-300 ${v.outer}`;
  const fontStyle = { fontFamily: "var(--font-dm-sans)" };

  const inner = (
    <>
      {/* White/contrast liquid fill bubble */}
      <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" aria-hidden="true">
        <span
          className={`absolute left-0 top-1/2 aspect-square w-full origin-center -translate-x-full -translate-y-1/2 rounded-full ${v.fill} transition-all duration-[520ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-x-0 group-hover:scale-150`}
        />
      </span>
      {/* Label on top — color transitions on hover */}
      <span className={`relative z-10 ${v.label} transition-colors duration-300`} style={fontStyle}>
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClass} no-underline ${className}`} style={fontStyle}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseClass} ${className}`} style={fontStyle}>
      {inner}
    </button>
  );
}
