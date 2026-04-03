import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="w-full py-16 md:py-24 px-6 md:px-12"
      style={{ background: "#050e05", color: "rgba(255,255,255,0.6)" }}
    >
      <div
        className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="lg:col-span-2 flex flex-col">
          <h3
            className="text-white text-3xl mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            TGHC
          </h3>
          <p
            className="text-[0.95rem] leading-relaxed max-w-[320px]"
            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
          >
            Surge Health India Private Limited. Delivering safe, science-led and
            personalized health coaching powered by technology to reverse chronic
            conditions.
          </p>
        </div>

        <div className="flex flex-col">
          <h4
            className="text-[0.8rem] font-bold tracking-[0.12em] uppercase mb-6"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Company
          </h4>
          <Link href="/about" className="text-[0.95rem] hover:text-white transition-colors mb-3">About Us</Link>
          <Link href="/success-stories" className="text-[0.95rem] hover:text-white transition-colors mb-3">Success Stories</Link>
          <Link href="/employers" className="text-[0.95rem] hover:text-white transition-colors mb-3">Employers</Link>
          <Link href="/insights" className="text-[0.95rem] hover:text-white transition-colors mb-3">Resource Center</Link>
          <Link href="/refunds-cancellation" className="text-[0.95rem] hover:text-white transition-colors mb-3">Refunds & Cancellation</Link>
        </div>

        <div className="flex flex-col">
          <h4
            className="text-[0.8rem] font-bold tracking-[0.12em] uppercase mb-6"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Conditions
          </h4>
          <Link href="/cardiovascular" className="text-[0.95rem] hover:text-white transition-colors mb-3">Cardiovascular Disease</Link>
          <Link href="/diabetes" className="text-[0.95rem] hover:text-white transition-colors mb-3">Diabetes & Prediabetes</Link>
          <Link href="/weight" className="text-[0.95rem] hover:text-white transition-colors mb-3">Weight Loss & Obesity</Link>
          <Link href="/womens-health" className="text-[0.95rem] hover:text-white transition-colors mb-3">Women's Health (PCOS)</Link>
          <Link href="/digestive" className="text-[0.95rem] hover:text-white transition-colors mb-3">Digestive Health</Link>
        </div>

        <div className="flex flex-col">
          <h4
            className="text-[0.8rem] font-bold tracking-[0.12em] uppercase mb-6"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Members
          </h4>
          <a href="https://member.tghclinic.com/#/login" target="_blank" rel="noopener noreferrer" className="text-[0.95rem] hover:text-white transition-colors mb-3">Log In / My Profile</a>
          <a href="https://member.tghclinic.com/#/know-your-risk" target="_blank" rel="noopener noreferrer" className="text-[0.95rem] hover:text-white transition-colors mb-3">Know Your Risks</a>
          <Link href="/contact" className="text-[0.95rem] hover:text-white transition-colors mb-3">Contact Us</Link>
          <a href="mailto:info@tghclinic.com" className="text-[0.95rem] hover:text-white transition-colors mb-3">info@tghclinic.com</a>
          <a href="tel:+916303046541" className="text-[0.95rem] hover:text-white transition-colors mb-3">+91 6303046541</a>
        </div>
      </div>

      <div
        className="max-w-[1240px] mx-auto mt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[0.85rem]"
        style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
      >
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} all rights reserved. Surge Health India Private Limited is a wholly owned subsidiary of TGHC Technologies Inc., Delaware.
        </p>
        <div className="flex gap-4 shrink-0">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
