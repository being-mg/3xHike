import { useState } from "react";
import { Link } from "react-router-dom";
import footerStudioBg from "../assets/images/footer_studio_bg_1796136892257.jpg";

export default function Footer() {
  const [bgFailed, setBgFailed] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative min-h-[88vh] overflow-hidden bg-[#050505] text-white flex flex-col justify-between">
      {/* Bespoke Studio Background with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-neutral-950 via-[#0a0c10] to-black">
        {!bgFailed && (
          <img
            src={footerStudioBg}
            alt="3xHike creative studio workspace"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover opacity-35"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/70 to-[#050505]/85" />
      </div>

      {/* Primary Conversion Centerpiece */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 md:px-10 pt-24 pb-16 max-w-4xl mx-auto">
        <p className="text-xs font-mono text-[#00d2ff] mb-4">
          Start a Conversation
        </p>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold text-white tracking-tight mb-6 leading-[0.98] font-display">
          Ready to scale <span className="text-[#00d2ff]">your brand?</span>
        </h2>

        <p className="text-base md:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl mx-auto">
          If your brand deserves sharper creatives, higher-converting paid social, and stronger revenue outcomes — let&apos;s build something impossible to ignore.
        </p>

        <Link
          to="/strategy-call"
          className="bg-white text-black hover:bg-[#00d2ff] px-8 py-4 rounded-md text-sm font-semibold tracking-wide transition-colors duration-150 inline-flex items-center justify-center whitespace-nowrap"
        >
          Book Your Free Strategy Call
        </Link>
      </div>

      {/* Quiet Editorial Footer Bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="text-base font-extrabold tracking-tight font-display text-white">
              3xHike
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>
            <span className="text-xs text-white/55">
              Social Media &amp; Performance Creative Agency
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs text-white/65">
            <button type="button" onClick={() => scrollToSection("work")} className="hover:text-white transition-colors cursor-pointer">
              Work
            </button>
            <button type="button" onClick={() => scrollToSection("about")} className="hover:text-white transition-colors cursor-pointer">
              About
            </button>
            <button type="button" onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">
              Services
            </button>
            <button type="button" onClick={() => scrollToSection("trends")} className="hover:text-white transition-colors cursor-pointer">
              Insights
            </button>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/60">
            <a href="mailto:3xhike@gmail.com" className="hover:text-[#00d2ff] transition-colors">
              3xhike@gmail.com
            </a>
            <span aria-hidden="true" className="text-white/25">·</span>
            <a href="tel:+919140659614" className="hover:text-[#00d2ff] transition-colors">
              +91 91406 59614
            </a>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-white/40">© 2026 3xHike</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
