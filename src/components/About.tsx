import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const proofMetrics = [
  { value: "42M+", label: "Organic & Paid Views", period: "Past 12 months" },
  { value: "3.8x", label: "Median Blended ROAS", period: "Across 24 brands" },
  { value: "68%", label: "Avg. 3-Sec Hook Hold", period: "Short-form reels" },
];

const pillars = [
  {
    num: "01",
    title: "Performance Marketing",
    body: "From local leaders to scaling consumer brands, we engineer paid acquisition systems built for measurable revenue growth and lower customer acquisition costs.",
  },
  {
    num: "02",
    title: "Audiences Into Communities",
    body: "We turn passive scrollers into loyal brand communities through platform-native storytelling, disciplined creative cadence, and rapid feedback loops.",
  },
  {
    num: "03",
    title: "Creative That Performs",
    body: "Short-form video, direct-response ad creatives, and branded campaigns designed for today's attention economy — every frame serves a clear conversion objective.",
  },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.dispatchEvent(new CustomEvent("pause-gallery-videos"));
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress: colorScrollProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const backgroundColor = useTransform(colorScrollProgress, [0, 0.8], ["#050505", "#FAFAFA"]);
  const textColor = useTransform(colorScrollProgress, [0, 0.8], ["#FFFFFF", "#0A0A0A"]);
  const brandHumanColor = useTransform(colorScrollProgress, [0, 0.8], ["#00d2ff", "#0070cc"]);
  const dividerColor = useTransform(
    colorScrollProgress,
    [0, 0.8],
    ["rgba(255,255,255,0.12)", "rgba(10,10,10,0.12)"]
  );

  return (
    <motion.section
      ref={containerRef}
      className="relative py-24 md:py-36 px-5 md:px-12 lg:px-20"
      style={{ backgroundColor }}
    >
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start"
        style={{ color: textColor }}
      >
        {/* Left Column: Primary Manifesto + Quantitative Proof */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 max-w-xl">
          <p className="text-xs font-mono font-medium opacity-55 mb-4">
            Why 3xHike
          </p>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.98] mb-6 font-extrabold tracking-tight font-display">
            Impossible <motion.span style={{ color: brandHumanColor }}>to ignore.</motion.span>
          </h2>
          <p className="text-base md:text-lg opacity-75 leading-relaxed">
            In feeds where attention disappears in under two seconds, we help ambitious brands earn it and convert it. We pair paid media rigor with platform-native creative production to turn views into pipeline.
          </p>

          {/* Quantitative Proof Strip adjacent to primary claim */}
          <motion.div
            className="grid grid-cols-3 gap-4 sm:gap-6 mt-10 pt-8 border-t"
            style={{ borderColor: dividerColor }}
          >
            {proofMetrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold leading-snug opacity-85">
                  {metric.label}
                </div>
                <div className="text-[11px] font-mono opacity-50">
                  {metric.period}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Core Agency Pillars */}
        <div className="lg:col-span-7 flex flex-col">
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.num}
              className="py-8 md:py-10 border-t first:lg:border-t-0 first:lg:pt-2"
              style={{ borderColor: dividerColor }}
            >
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-xs font-mono font-semibold opacity-45 tabular-nums">
                  {pillar.num}.
                </span>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight font-display">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm md:text-base opacity-75 leading-relaxed pl-7 max-w-2xl">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
