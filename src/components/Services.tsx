import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus, Minus } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Meta Ads",
    desc: "High-converting campaigns designed to generate qualified leads, sales, and predictable scale.",
    deliverables: ["Full-funnel campaign architecture", "Weekly hook & angle split testing", "Live CPA & ROAS reporting"],
    outcome: "Built for profitable spend scaling from week two.",
  },
  {
    num: "02",
    title: "Creative Production",
    desc: "Cinematic reels, UGC ads, branded visuals, and thumb-stopping creatives built for modern feeds.",
    deliverables: ["Concept scripting & storyboards", "Studio & on-location shoots", "Multi-ratio ad exports (9:16, 4:5)"],
    outcome: "Fresh creative batches shipped every two weeks.",
  },
  {
    num: "03",
    title: "Performance Marketing",
    desc: "Data-driven scaling strategies focused on net ROI, acquisition cost reduction, and revenue velocity.",
    deliverables: ["Attribution & funnel diagnostics", "Offer & landing page audits", "Cross-channel budget allocation"],
    outcome: "Aligned directly to net contribution margin.",
  },
  {
    num: "04",
    title: "Social Media Growth",
    desc: "Build category authority, trust, and audience loyalty through consistent platform-native content systems.",
    deliverables: ["Editorial content calendar", "Series & format development", "Community retention playbooks"],
    outcome: "Compounding organic reach that lowers paid CAC.",
  },
  {
    num: "05",
    title: "Video Editing",
    desc: "Fast-paced edits engineered for first-3-second retention, watch time, and direct conversions.",
    deliverables: ["Retention-cut short-form edits", "Custom motion graphics & captions", "Sound design & color grading"],
    outcome: "Designed to maximize thumbstop and hold rates.",
  },
  {
    num: "06",
    title: "Branding & Positioning",
    desc: "Craft a visual identity and messaging system people instantly recognize across every channel.",
    deliverables: ["Positioning & messaging hierarchy", "Visual identity & typography kit", "Social & ad design templates"],
    outcome: "A cohesive voice that stands apart from lookalike ads.",
  },
  {
    num: "07",
    title: "Lead Generation",
    desc: "Funnels and campaigns engineered to bring qualified sales conversations consistently.",
    deliverables: ["Qualification forms & CRM routing", "Retargeting & follow-up sequences", "Lead quality scoring loops"],
    outcome: "Predictable calendar bookings with vetted prospects.",
  },
  {
    num: "08",
    title: "Analytics & Optimization",
    desc: "Real-time insights, structured creative testing, and rapid iteration focused on measurable performance.",
    deliverables: ["Hook-rate & hold-rate dashboards", "Creative fatigue monitoring", "Bi-weekly iteration sprints"],
    outcome: "Every creative decision backed by live conversion data.",
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const backgroundColor = useTransform(scrollYProgress, [0, 0.8], ["#FAFAFA", "#050505"]);
  const textColor = useTransform(scrollYProgress, [0, 0.8], ["#0A0A0A", "#FFFFFF"]);
  const borderColor = useTransform(
    scrollYProgress,
    [0, 0.8],
    ["rgba(10,10,10,0.12)", "rgba(255,255,255,0.14)"]
  );

  return (
    <motion.section
      ref={containerRef}
      className="py-20 md:py-32 px-5 md:px-12 lg:px-20"
      style={{ backgroundColor }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ color: textColor }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-16"
        >
          <div>
            <p className="text-xs font-mono font-medium opacity-55 mb-3">
              Capabilities · 01–08
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight leading-[1.02] font-display">
              Our Expertise
            </h2>
          </div>
          <p className="text-sm md:text-base opacity-65 max-w-md leading-relaxed">
            Select any capability below to inspect deliverables and how we structure execution for client teams.
          </p>
        </motion.div>

        <div className="flex flex-col">
          {services.map((service, i) => {
            const isOpen = expandedIndex === i;
            return (
              <motion.div
                key={service.num}
                className="border-t last:border-b transition-colors"
                style={{ color: textColor, borderColor }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group w-full text-left py-7 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-10 cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 md:gap-6 min-w-0">
                    <span className="text-xs md:text-sm font-mono font-medium opacity-45 tabular-nums shrink-0">
                      {service.num}
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight transition-colors duration-150 group-hover:text-[#00b4d8] font-display">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pl-8 md:pl-0">
                    <p className="text-sm md:text-base opacity-70 max-w-sm leading-relaxed">
                      {service.desc}
                    </p>
                    <span
                      className={`w-10 h-10 rounded-full border border-current/25 flex items-center justify-center shrink-0 transition-colors duration-150 ${
                        isOpen
                          ? "border-[#00b4d8] text-[#00b4d8]"
                          : "opacity-60 group-hover:opacity-100 group-hover:border-[#00b4d8] group-hover:text-[#00b4d8]"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-8 md:pl-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
                        <div className="md:col-span-7">
                          <p className="text-xs font-mono opacity-50 mb-3">Included Deliverables</p>
                          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm opacity-85">
                            {service.deliverables.map((item) => (
                              <li key={item} className="leading-snug">
                                · {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col lg:flex-row sm:items-center md:items-start lg:items-center justify-between gap-4">
                          <p className="text-xs sm:text-sm opacity-65 max-w-xs">{service.outcome}</p>
                          <Link
                            to="/strategy-call"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00b4d8] hover:underline whitespace-nowrap shrink-0"
                          >
                            <span>Discuss {service.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
