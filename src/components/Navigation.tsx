import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoImage from "../assets/images/logo.png";

const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "trends", label: "Insights" },
];

export default function Navigation() {
  const [activeId, setActiveId] = useState("work");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.15, 0.35], rootMargin: "-20% 0px -45% 0px" }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[90] transition-colors duration-200 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-black/70 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo anchored in top-left corner */}
        <button
          type="button"
          onClick={() => scrollToSection("work")}
          aria-label="3xHike Home"
          className="flex items-center shrink-0 cursor-pointer hover:opacity-85 transition-opacity duration-150"
        >
          <img
            src={logoImage}
            alt="3xHike Logo"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 md:h-11 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? "text-white" : "text-white/65 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#00d2ff] transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/strategy-call"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#00d2ff] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book Strategy Call
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="md:hidden bg-[#080808]/95 backdrop-blur-xl border-b border-white/10 px-5 py-4 flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left py-3 px-2 text-base font-medium border-b border-white/5 transition-colors cursor-pointer ${
                  activeId === item.id ? "text-[#00d2ff]" : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/strategy-call"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 w-full py-3 px-4 text-center text-sm font-semibold bg-white text-black hover:bg-[#00d2ff] rounded-md transition-colors"
            >
              Book Strategy Call
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
