import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Trends from "./components/Trends";
import PhysicsPlayground from "./components/PhysicsPlayground";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";

export default function HomePage() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenisRef.current = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      const raf = (time: number) => {
        lenisRef.current?.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    }

    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      lenisRef.current?.destroy();
    };
  }, []);

  return (
    <main className="relative">
      <CustomCursor />
      <Navigation />
      <div id="work">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="services">
        <Services />
      </div>
      <div className="relative">
        <PhysicsPlayground />
        <div id="trends">
          <Trends />
        </div>
        <div id="contact">
          <Footer />
        </div>
      </div>
    </main>
  );
}
