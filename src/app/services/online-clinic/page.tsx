import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import AnimatedButton from "@/app/components/ui/AnimatedButton";
import {
  Zap,
  BarChart3,
  TrendingDown,
  Clock,
  User,
  Globe,
  Stethoscope,
  HeartPulse,
  FlaskConical,
  ClipboardList,
  Activity,
  ShieldCheck,
  PhoneCall,
  Target,
  Rocket,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "24×7 Online Clinic Platform | TGHC – Whole-Person Health",
  description:
    "Give every employee instant access to doctors and health coaches — anytime, anywhere. TGHC's 24×7 Online Clinic Platform is India's most trusted B2B digital health solution.",
};

// ─── Data ──────────────────────────────────────────────────────────────────────
const whyLove = [
  {
    Icon: Zap,
    title: "Zero friction for HR",
    desc: "Onboard your entire workforce in under a week. No IT setup, no paperwork — our team handles end-to-end deployment.",
  },
  {
    Icon: BarChart3,
    title: "Real-time utilisation reports",
    desc: "HR gets a live dashboard of platform usage, health trends, and ROI metrics — updated every 24 hours.",
  },
  {
    Icon: TrendingDown,
    title: "Cuts insurance costs fast",
    desc: "Preventive digital care reduces inpatient admissions and pharmacy spend. Clients see 12–18% cost savings in Year 1.",
  },
  {
    Icon: ShieldCheck,
    title: "Clinically validated outcomes",
    desc: "TGHC's results are published in peer-reviewed international journals — making us India's only B2B health platform with third-party validated ROI.",
  },
];

const makesPerfect = [
  {
    num: "01",
    Icon: Clock,
    title: "Doctor consultations in under 3 minutes",
    desc: "MBBS + specialist doctors available round the clock — employees get real medical guidance, not chatbot scripts.",
  },
  {
    num: "02",
    Icon: User,
    title: "Dedicated health coaches",
    desc: "Every employee is assigned a personal coach for nutrition, lifestyle, and chronic disease management.",
  },
  {
    num: "03",
    Icon: Globe,
    title: "No location barrier",
    desc: "Employees in Tier-1 or Tier-4 cities get identical, high-quality care — on mobile, tablet, or desktop.",
  },
];

const platformFeatures = [
  { Icon: Stethoscope, title: "24×7 Doctor Consultation", desc: "Video, voice, and chat consultations with verified MBBS and specialist doctors." },
  { Icon: HeartPulse, title: "Assigned Health Coach", desc: "Continuous 1:1 coaching for nutrition, sleep, stress, and chronic condition goals." },
  { Icon: FlaskConical, title: "E-Prescriptions & Labs", desc: "Digital prescriptions and integrated lab test orders with home collection." },
  { Icon: ClipboardList, title: "Health Risk Assessment", desc: "AI-driven HRA that generates personalised intervention plans per employee." },
  { Icon: Activity, title: "Progress Tracking", desc: "Employee biometrics, vitals, and goal completions tracked longitudinally." },
  { Icon: ShieldCheck, title: "Data Privacy by Design", desc: "Zero employer access to individual records. Fully compliant with DPDP Act." },
];

const cspSteps = [
  {
    num: "STEP 1",
    Icon: PhoneCall,
    color: "#c97a10",
    title: "Needs Discovery",
    desc: "30-minute call with our clinical consultant. We map your workforce size, risk categories, and existing health spend — for free.",
  },
  {
    num: "STEP 2",
    Icon: Target,
    color: "#2c632c",
    title: "Proposal & Benchmarking",
    desc: "We benchmark your current employee health benefits against industry leaders and present a tailored programme with clear ROI projections.",
  },
  {
    num: "STEP 3",
    Icon: Rocket,
    color: "#163616",
    title: "Customisation",
    desc: "Every aspect of the platform is configured for your workforce — coverage tiers, specialties, coach assignments, and reporting dashboards.",
  },
  {
    num: "STEP 4",
    Icon: BookOpen,
    color: "#0a3a0a",
    title: "Onboarding & Activation",
    desc: "Expert-led employee onboarding sessions ensure high Day-1 adoption. Your team is live within 5–7 working days.",
  },
  {
    num: "STEP 5",
    Icon: CheckCircle2,
    color: "#4a7c2f",
    title: "Ongoing Success Management",
    desc: "A dedicated Client Success Manager reviews utilisation data monthly and continuously optimises the programme for maximum impact.",
  },
];

const testimonials = [
  {
    quote: "The platform reduced our employee absenteeism by 22% in the first quarter. The coaching module is genuinely loved by our workforce.",
    name: "Aditya Kapoor",
    role: "VP – HR, Large FMCG Conglomerate",
    avatar: "/images/george.avif",
  },
  {
    quote: "TGHC made it effortless to provide 24×7 healthcare access to our 3,000 employees across 12 cities. Setup took less than a week.",
    name: "Priya Menon",
    role: "Chief People Officer, IT Services Firm",
    avatar: "/images/priyanka.avif",
  },
];

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function OnlineClinicPage() {
  return (
    <main style={{ fontFamily: "var(--font-dm-sans)", background: "#FDFAF5" }} className="pt-[116px]">

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="w-full py-16 md:py-24" style={{ background: "#FDFAF5" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* Left */}
            <div className="lg:w-[52%] flex flex-col gap-6">
              <span className="inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.18em]"
                style={{ color: "rgba(22,54,22,0.5)" }}>
                <span className="w-5 h-px inline-block" style={{ background: "rgba(22,54,22,0.3)" }} />
                24×7 Online Clinic Platform
              </span>

              <h1 className="font-bold leading-[1.1]"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2.6rem, 5vw, 4rem)", color: "#0a1f0a" }}>
                Every employee deserves a doctor — not a waiting room.
              </h1>

              <p className="text-[1.05rem] leading-relaxed" style={{ color: "rgba(10,31,10,0.65)" }}>
                TGHC&apos;s 24×7 Online Clinic gives your entire workforce instant, high-quality access to certified doctors and health coaches — from any device, at any hour. No travel. No copay delays. No compromise.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <AnimatedButton href="#contact" variant="accent">Book a Free Demo</AnimatedButton>
                <AnimatedButton href="#how-it-works" variant="outline">See How It Works</AnimatedButton>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 pt-4">
                {[
                  { num: "10,000+", label: "Employees Covered" },
                  { num: "< 3 min", label: "Avg. Consult Wait" },
                  { num: "94%", label: "Employee Satisfaction" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="text-[1.6rem] font-bold" style={{ color: "#163616" }}>{s.num}</span>
                    <span className="text-[0.78rem]" style={{ color: "rgba(10,31,10,0.5)" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Hero image */}
            <div className="lg:w-[48%] relative">
              <div className="relative rounded-[24px] overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <Image src="/images/online-platform.jpg" alt="TGHC 24×7 Online Clinic Platform"
                  fill sizes="(max-width:1024px) 100vw, 600px" className="object-cover" priority />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,31,10,0.5) 0%, transparent 60%)" }} />

                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-full"
                  style={{ background: "rgba(253,250,245,0.95)", backdropFilter: "blur(12px)", boxShadow: "0 4px 16px rgba(10,31,10,0.15)" }}>
                  <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
                  <span className="text-[0.72rem] font-bold" style={{ color: "#163616" }}>Doctors Online Now</span>
                </div>

                <div className="absolute bottom-4 right-4 px-4 py-3 rounded-[14px]"
                  style={{ background: "rgba(253,250,245,0.95)", backdropFilter: "blur(12px)", boxShadow: "0 8px 24px rgba(10,31,10,0.15)" }}>
                  <p className="text-[0.68rem] font-bold uppercase tracking-wider mb-0.5" style={{ color: "rgba(10,31,10,0.4)" }}>Avg Wait Time</p>
                  <p className="text-[1.4rem] font-bold" style={{ color: "#0a1f0a" }}>{"<"} 3 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TRUSTED BY ──────────────────────────────────────────────────── */}
      <section className="py-10 border-y" style={{ borderColor: "rgba(10,31,10,0.07)", background: "#f6faf3" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <p className="text-center text-[0.75rem] font-bold uppercase tracking-[0.18em] mb-6"
            style={{ color: "rgba(10,31,10,0.4)" }}>
            Trusted by leading organisations across India
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-3">
            {["FMCG Enterprise", "IT Services", "Manufacturing Co.", "Healthcare Group", "Retail Chain"].map((name) => (
              <span key={name} className="text-[0.82rem] font-semibold px-4 py-1.5 rounded-full"
                style={{ background: "rgba(44,99,44,0.08)", color: "rgba(10,31,10,0.55)" }}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHY COMPANIES LOVE TGHC (4 points) ─────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: "#FDFAF5" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

            {/* Left sticky */}
            <div className="lg:sticky lg:top-[100px] lg:w-[38%] shrink-0">
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] block mb-3"
                style={{ color: "rgba(22,54,22,0.45)" }}>Why HR Teams Choose Us</span>
              <h2 className="font-bold mb-4 leading-[1.1]"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#0a1f0a" }}>
                Why companies love TGHC for their employees
              </h2>
              <p className="text-[0.98rem] leading-relaxed mb-6" style={{ color: "rgba(10,31,10,0.6)" }}>
                We solve the exact pain points that keep HR leaders up at night — from low utilisation to high claims costs.
              </p>
              <AnimatedButton href="#contact" variant="accent">Talk to Our Team</AnimatedButton>
            </div>

            {/* Right — 4 reasons */}
            <div className="flex-1 flex flex-col gap-0">
              {whyLove.map(({ Icon, title, desc }, i) => (
                <div key={i} className="flex gap-5 py-7 group"
                  style={{ borderTop: "1px solid rgba(10,31,10,0.08)", borderBottom: i === whyLove.length - 1 ? "1px solid rgba(10,31,10,0.08)" : "none" }}>
                  <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center mt-0.5"
                    style={{ background: "rgba(44,99,44,0.1)" }}>
                    <Icon size={20} style={{ color: "#2c632c" }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[1.1rem] mb-2 group-hover:text-[#2c632c] transition-colors"
                      style={{ color: "#0a1f0a", fontFamily: "var(--font-playfair)" }}>
                      {title}
                    </h3>
                    <p className="text-[0.95rem] leading-relaxed" style={{ color: "rgba(10,31,10,0.6)" }}>
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. WHAT MAKES TGHC PERFECT ─────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: "#f6faf3" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">

            {/* Left image */}
            <div className="lg:w-[46%] relative">
              <div className="relative rounded-[24px] overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <Image src="/images/yog-girl.jpg" alt="Employee using TGHC platform"
                  fill sizes="(max-width:1024px) 100vw, 550px" className="object-cover" />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(10,31,10,0.7) 0%, transparent 50%)" }} />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="px-4 py-3 rounded-[14px]"
                    style={{ background: "rgba(253,250,245,0.92)", backdropFilter: "blur(12px)" }}>
                    <p className="text-[0.7rem] font-bold uppercase tracking-wider mb-1"
                      style={{ color: "rgba(10,31,10,0.4)" }}>Platform Outcome</p>
                    <p className="text-[0.9rem] font-semibold" style={{ color: "#0a1f0a" }}>
                      68% of hypertensive employees improved BP readings within 90 days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — numbered list */}
            <div className="lg:w-[54%] flex flex-col">
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] block mb-3"
                style={{ color: "rgba(22,54,22,0.45)" }}>Platform Strengths</span>
              <h2 className="font-bold mb-8 leading-[1.1]"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#0a1f0a" }}>
                What makes TGHC perfect for your employees
              </h2>

              <div className="flex flex-col gap-0">
                {makesPerfect.map(({ num, Icon, title, desc }, i) => (
                  <div key={i} className="flex gap-5 py-6 group"
                    style={{ borderTop: "1px solid rgba(10,31,10,0.08)", borderBottom: i === makesPerfect.length - 1 ? "1px solid rgba(10,31,10,0.08)" : "none" }}>
                    <div className="shrink-0 flex flex-col items-center gap-1 pt-0.5">
                      <span className="text-[0.62rem] font-bold" style={{ color: "rgba(10,31,10,0.3)" }}>{num}</span>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: "rgba(44,99,44,0.1)" }}>
                        <Icon size={16} style={{ color: "#2c632c" }} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-[1.1rem] mb-1.5 group-hover:text-[#2c632c] transition-colors"
                        style={{ color: "#0a1f0a", fontFamily: "var(--font-playfair)" }}>
                        {title}
                      </h3>
                      <p className="text-[0.94rem] leading-relaxed" style={{ color: "rgba(10,31,10,0.6)" }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <AnimatedButton href="#contact" variant="accent">Get a Free Workforce Assessment</AnimatedButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. PLATFORM FEATURES ────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: "#0a1f0a" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] block mb-3"
              style={{ color: "rgba(232,240,220,0.45)" }}>The Platform</span>
            <h2 className="font-bold leading-[1.1]"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#E8F0DC" }}>
              Everything inside the 24×7 Online Clinic
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ background: "rgba(232,240,220,0.1)", borderRadius: 20, overflow: "hidden" }}>
            {platformFeatures.map(({ Icon, title, desc }, i) => (
              <div key={i} className="group flex flex-col gap-4 p-7 transition-all duration-300 hover:bg-[#163616]"
                style={{ background: "rgba(232,240,220,0.04)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(232,240,220,0.1)" }}>
                  <Icon size={20} style={{ color: "#a5d6a7" }} />
                </div>
                <h3 className="font-bold text-[1.02rem]"
                  style={{ color: "#E8F0DC", fontFamily: "var(--font-playfair)" }}>
                  {title}
                </h3>
                <p className="text-[0.9rem] leading-relaxed" style={{ color: "rgba(232,240,220,0.6)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <AnimatedButton href="#contact" variant="light">Request Platform Demo</AnimatedButton>
          </div>
        </div>
      </section>

      {/* ── 6. CONSULTATIVE SALES PROCESS (5 steps) ────────────────────────── */}
      <section id="how-it-works" className="py-20 md:py-28" style={{ background: "#FDFAF5" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">

            {/* Left heading + CTA card */}
            <div className="lg:w-[38%] shrink-0 flex flex-col gap-8">
              <div>
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] block mb-3"
                  style={{ color: "rgba(22,54,22,0.45)" }}>Our Process</span>
                <h2 className="font-bold leading-[1.1]"
                  style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#0a1f0a" }}>
                  Consultative sales process for HR
                </h2>
                <p className="mt-4 text-[0.96rem] leading-relaxed" style={{ color: "rgba(10,31,10,0.6)" }}>
                  We don&apos;t believe in feature demos. We believe in understanding your workforce first — then presenting a solution built for your specific needs.
                </p>
              </div>

              {/* CTA card */}
              <div className="rounded-[20px] overflow-hidden" style={{ background: "#163616" }}>
                <div className="relative h-[180px]">
                  <Image src="/images/happy-employ.avif" alt="Happy employees"
                    fill sizes="400px" className="object-cover opacity-60" />
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(to bottom, transparent 0%, #163616 100%)" }} />
                </div>
                <div className="px-6 pb-6 -mt-4 relative">
                  <p className="text-[0.8rem] font-bold uppercase tracking-wider mb-2"
                    style={{ color: "rgba(232,240,220,0.5)" }}>
                    Solutions tailored to your team
                  </p>
                  <p className="text-[1rem] font-semibold mb-5" style={{ color: "#E8F0DC" }}>
                    Let&apos;s build a healthier workforce together.
                  </p>
                  <AnimatedButton href="#contact" variant="accent">Talk To Our Team</AnimatedButton>
                </div>
              </div>
            </div>

            {/* Right — 5 steps */}
            <div className="flex-1 flex flex-col gap-0">
              {cspSteps.map(({ num, Icon, color, title, desc }, i) => (
                <div key={i} className="flex gap-5 py-7 group"
                  style={{ borderTop: "1px solid rgba(10,31,10,0.08)", borderBottom: i === cspSteps.length - 1 ? "1px solid rgba(10,31,10,0.08)" : "none" }}>
                  <div className="shrink-0 flex flex-col items-center gap-2 pt-0.5">
                    <span className="text-[0.6rem] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: color, color: "#fff" }}>{num}</span>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: "rgba(44,99,44,0.1)" }}>
                      <Icon size={16} style={{ color: "#2c632c" }} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-[1.15rem] mb-2 group-hover:text-[#2c632c] transition-colors"
                      style={{ color: "#0a1f0a", fontFamily: "var(--font-playfair)" }}>
                      {title}
                    </h3>
                    <p className="text-[0.95rem] leading-relaxed" style={{ color: "rgba(10,31,10,0.62)" }}>
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: "#f6faf3" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] block mb-3"
              style={{ color: "rgba(22,54,22,0.45)" }}>Success Stories</span>
            <h2 className="font-bold"
              style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#0a1f0a" }}>
              Hear from HR leaders who made the switch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="flex flex-col gap-5 p-8 rounded-[20px]"
                style={{ background: "#fff", border: "1px solid rgba(10,31,10,0.07)", boxShadow: "0 4px 20px rgba(10,31,10,0.05)" }}>
                <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                  <path d="M0 20V12.267C0 10.178 0.444 8.267 1.333 6.533 2.222 4.8 3.378 3.289 4.8 2L7.467 4.667C6.444 5.778 5.689 6.933 5.2 8.133 4.711 9.333 4.467 10.622 4.467 12H8V20H0ZM16 20V12.267C16 10.178 16.444 8.267 17.333 6.533 18.222 4.8 19.378 3.289 20.8 2L23.467 4.667C22.444 5.778 21.689 6.933 21.2 8.133 20.711 9.333 20.467 10.622 20.467 12H24V20H16Z"
                    fill="rgba(44,99,44,0.2)" />
                </svg>
                <p className="text-[1rem] leading-relaxed font-medium" style={{ color: "#0a1f0a" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2"
                  style={{ borderTop: "1px solid rgba(10,31,10,0.07)" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 22, overflow: "hidden", flexShrink: 0 }}>
                    <Image src={t.avatar} alt={t.name} width={44} height={44}
                      style={{ width: 44, height: 44, objectFit: "cover" }} />
                  </div>
                  <div>
                    <p className="text-[0.88rem] font-bold" style={{ color: "#0a1f0a" }}>{t.name}</p>
                    <p className="text-[0.78rem]" style={{ color: "rgba(10,31,10,0.5)" }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CLINICAL PROOF ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: "#FDFAF5" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center">

            {/* Left image */}
            <div className="lg:w-[46%] relative rounded-[20px] overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <Image src="/images/happy-family.jpg" alt="TGHC Clinical Outcomes"
                fill sizes="600px" className="object-cover" />
              <div className="absolute inset-0" style={{ background: "rgba(10,31,10,0.45)" }} />
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="text-center">
                  <p className="text-[3.6rem] font-bold text-white leading-none">91%</p>
                  <p className="mt-2 text-[1rem]" style={{ color: "rgba(255,255,255,0.8)" }}>
                    of chronic condition employees improved in 6 months
                  </p>
                </div>
              </div>
            </div>

            {/* Right content */}
            <div className="lg:w-[54%]">
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] block mb-3"
                style={{ color: "rgba(22,54,22,0.45)" }}>We Know Our Science</span>
              <h2 className="font-bold mb-5 leading-[1.1]"
                style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#0a1f0a" }}>
                Published outcomes — not just promises
              </h2>
              <p className="text-[0.98rem] leading-relaxed mb-6" style={{ color: "rgba(10,31,10,0.65)" }}>
                TGHC&apos;s member outcomes are rigorously tracked and published in a peer-reviewed international medical journal — making us one of India&apos;s only B2B health platforms with third-party validated results.
              </p>

              <div className="flex flex-col gap-3 mb-8">
                {[
                  "68% reduction in HbA1c levels among diabetic employees",
                  "54% improvement in BP readings for hypertensive employees",
                  "22% average reduction in employee absenteeism",
                  "15–18% decrease in group health insurance claims",
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "rgba(44,99,44,0.12)" }}>
                      <CheckCircle2 size={12} style={{ color: "#2c632c" }} />
                    </div>
                    <p className="text-[0.93rem]" style={{ color: "rgba(10,31,10,0.75)" }}>{point}</p>
                  </div>
                ))}
              </div>

              <AnimatedButton href="/publications" variant="outline">Read the Publications</AnimatedButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. FINAL CTA ────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24" style={{ background: "#0a1f0a" }}>
        <div className="max-w-[800px] mx-auto px-6 text-center flex flex-col items-center gap-6">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em]"
            style={{ color: "rgba(232,240,220,0.4)" }}>Ready to Get Started?</span>
          <h2 className="font-bold leading-[1.1]"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2.2rem, 4vw, 3.2rem)", color: "#E8F0DC" }}>
            Give your workforce the healthcare they actually deserve.
          </h2>
          <p className="text-[1rem] leading-relaxed max-w-[520px]" style={{ color: "rgba(232,240,220,0.62)" }}>
            Schedule a 30-minute discovery call. We&apos;ll assess your workforce needs and show you exactly what the platform can do — with no obligation.
          </p>

          <div className="w-full max-w-[480px] flex flex-col gap-3 mt-4">
            <input type="text" placeholder="Your Name"
              className="w-full h-12 px-4 rounded-xl text-[0.95rem] outline-none placeholder-gray-500"
              style={{ background: "rgba(232,240,220,0.08)", color: "#E8F0DC", border: "1px solid rgba(232,240,220,0.15)" }} />
            <input type="email" placeholder="Work Email"
              className="w-full h-12 px-4 rounded-xl text-[0.95rem] outline-none placeholder-gray-500"
              style={{ background: "rgba(232,240,220,0.08)", color: "#E8F0DC", border: "1px solid rgba(232,240,220,0.15)" }} />
            <input type="text" placeholder="Company Name & Size"
              className="w-full h-12 px-4 rounded-xl text-[0.95rem] outline-none placeholder-gray-500"
              style={{ background: "rgba(232,240,220,0.08)", color: "#E8F0DC", border: "1px solid rgba(232,240,220,0.15)" }} />
            <AnimatedButton href="#contact" variant="accent">Book My Free Discovery Call</AnimatedButton>
          </div>

          <p className="text-[0.75rem]" style={{ color: "rgba(232,240,220,0.35)" }}>
            No commitment. No spam. First call is always free.
          </p>
        </div>
      </section>

      {/* ── 10. RELATED SERVICES ────────────────────────────────────────────── */}
      <section className="py-16" style={{ background: "#f6faf3" }}>
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <p className="text-[0.82rem] font-bold uppercase tracking-[0.15em] mb-8"
            style={{ color: "rgba(10,31,10,0.4)" }}>Explore Other TGHC Services</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "Health Transformation Program", href: "/services/health-transformation", img: "/images/yog-girl.jpg" },
              { title: "Onsite Clinic Setup", href: "/services/onsite-clinic", img: "/images/onsite-clinic-setup.jpg" },
              { title: "Onsite Health Camps", href: "/services/onsite-camps", img: "/images/onsite-health-camp.jpg" },
            ].map((s) => (
              <Link key={s.href} href={s.href}
                className="group relative rounded-[16px] overflow-hidden no-underline"
                style={{ aspectRatio: "16/9", display: "block" }}>
                <Image src={s.img} alt={s.title} fill sizes="400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(10,31,10,0.85) 0%, transparent 60%)" }} />
                <p className="absolute bottom-3 left-4 right-4 text-[0.95rem] font-bold text-white leading-snug"
                  style={{ fontFamily: "var(--font-playfair)" }}>
                  {s.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
