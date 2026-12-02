import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Link } from "react-router-dom";

interface Insight {
  id: number;
  title: string;
  date: string;
  readTime: string;
  category: "Paid Social" | "Creative" | "Growth";
  summary: string;
  takeaways: string[];
  color: string;
  shape: string;
}

const insights: Insight[] = [
  {
    id: 1,
    title: "Why Most Ads Fail in the First 3 Seconds",
    date: "14 May 2026",
    readTime: "4 min read",
    category: "Paid Social",
    summary:
      "Over 72% of paid social viewers decide whether to keep watching before a brand finishes its intro logo. Replacing slow brand reveals with visual pattern interrupts consistently lifts 3-second thumbstop rates above 40%.",
    takeaways: [
      "Open on motion, tension, or the end result within the first 0.6 seconds — never a logo slate.",
      "Pair visual hooks with concise on-screen text designed for sound-off mobile feeds.",
      "Test 4 opening hooks against the same body edit to isolate hook lift cleanly.",
    ],
    color: "bg-[#00d2ff]",
    shape: "flower",
  },
  {
    id: 2,
    title: "The Psychology Behind Viral Reels",
    date: "2 May 2026",
    readTime: "5 min read",
    category: "Creative",
    summary:
      "Shareability isn't luck — it's identity signaling. Short-form videos that travel organically give viewers a clear social currency to send to a friend or save for later.",
    takeaways: [
      "Structure pacing in 2.5-second visual beats so attention never flatlines.",
      "Build curiosity gaps early and pay them off decisively before the final 20% mark.",
      "Optimize for sends-per-reach over passive likes; sends drive algorithmic distribution.",
    ],
    color: "bg-current",
    shape: "stack",
  },
  {
    id: 3,
    title: "Meta Ads vs Organic Content in 2026",
    date: "18 April 2026",
    readTime: "6 min read",
    category: "Paid Social",
    summary:
      "Treating organic and paid as separate silos wastes creative intelligence. The highest-performing brands use organic reels as a zero-cost validation lab, then scale proven winners with paid budget.",
    takeaways: [
      "Promote top-quartile organic performers using post-ID whitelisting to preserve social proof.",
      "Separate prospecting creative (education & intrigue) from retargeting (proof & objection handling).",
      "Refresh winning ad angles every 14–21 days before frequency degrades CPA.",
    ],
    color: "bg-[#00d2ff]",
    shape: "wave",
  },
  {
    id: 4,
    title: "How Local Brands Scale Using Short-Form Video",
    date: "4 April 2026",
    readTime: "4 min read",
    category: "Growth",
    summary:
      "Regional businesses often win faster than national brands because local familiarity cuts acquisition cost immediately. Hyper-specific geo-hooks turn local reels into booked consultations.",
    takeaways: [
      "Call out the city, neighborhood, or local problem in the first spoken line.",
      "Show real spaces, behind-the-scenes craft, and client outcomes rather than stock footage.",
      "Pair local reels with instant-response WhatsApp or strategy call lead forms.",
    ],
    color: "bg-[#00d2ff]",
    shape: "wave-alt",
  },
  {
    id: 5,
    title: "What Makes UGC Ads Convert Better",
    date: "20 March 2026",
    readTime: "5 min read",
    category: "Creative",
    summary:
      "Over-scripted creator ads look like commercials and get scrolled past. High-converting UGC balances authentic handheld framing with tight direct-response structure.",
    takeaways: [
      "Lead with a relatable frustration before introducing the product as the mechanism.",
      "Show physical product proof and tactile demonstrations within the first 8 seconds.",
      "Keep CTAs conversational and concrete rather than generic discount shouts.",
    ],
    color: "bg-current",
    shape: "stack",
  },
];

const categories: Array<"All" | Insight["category"]> = ["All", "Paid Social", "Creative", "Growth"];

export default function Trends() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<"All" | Insight["category"]>("All");
  const [activeInsight, setActiveInsight] = useState<Insight | null>(null);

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

  useEffect(() => {
    if (!activeInsight) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveInsight(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeInsight]);

  const filteredInsights =
    selectedCategory === "All"
      ? insights
      : insights.filter((item) => item.category === selectedCategory);

  return (
    <motion.section
      ref={containerRef}
      className="relative py-20 md:py-32 px-5 md:px-12 lg:px-20 min-h-screen overflow-hidden"
      style={{ backgroundColor }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-6 md:pt-12 relative z-50">
        {/* Left Column */}
        <motion.div
          className="lg:col-span-5 relative lg:sticky lg:top-28 flex flex-col justify-between gap-8"
          style={{ color: textColor }}
        >
          <div>
            <p className="text-xs font-mono font-medium opacity-55 mb-3">
              Editorial · Performance Notes
            </p>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold tracking-tight leading-[0.98] mb-5 font-display">
              Attention is the new <span className="text-[#00b4d8]">currency.</span>
            </h2>
            <p className="text-sm md:text-base opacity-70 leading-relaxed max-w-md mb-8">
              Field notes from active ad accounts — creative retention mechanics, Meta testing structures, and UGC frameworks we ship weekly.
            </p>

            {/* Functional Category Filter Control */}
            <div
              role="tablist"
              aria-label="Filter insights by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-current/5 border border-current/15"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-[#00d2ff] text-black"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right List */}
        <motion.div className="lg:col-span-7 flex flex-col" style={{ color: textColor }}>
          {filteredInsights.map((trend, i) => (
            <motion.button
              key={trend.id}
              type="button"
              onClick={() => setActiveInsight(trend)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="group w-full text-left py-8 border-t last:border-b flex items-center gap-5 md:gap-8 cursor-pointer transition-colors"
              style={{ borderColor }}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 relative opacity-90 group-hover:scale-105 transition-transform duration-200">
                <Shape type={trend.shape} color={trend.color} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono opacity-55 mb-2">
                  <span>{trend.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{trend.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{trend.readTime}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight leading-snug group-hover:text-[#00b4d8] transition-colors duration-150 font-display">
                  {trend.title}
                </h3>
                <p className="text-sm opacity-65 mt-2 line-clamp-2 leading-relaxed">
                  {trend.summary}
                </p>
              </div>

              <span className="w-9 h-9 rounded-full border border-current/20 flex items-center justify-center shrink-0 opacity-60 group-hover:opacity-100 group-hover:border-[#00b4d8] group-hover:text-[#00b4d8] transition-colors duration-150">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeInsight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[130] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setActiveInsight(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0d0d0d] border border-white/15 rounded-2xl max-w-2xl w-full p-6 md:p-10 text-white shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-white/55 mb-2">
                    <span className="text-[#00d2ff]">{activeInsight.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeInsight.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeInsight.readTime}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight font-display">
                    {activeInsight.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close insight"
                  onClick={() => setActiveInsight(null)}
                  className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <p className="text-base text-white/80 leading-relaxed">
                  {activeInsight.summary}
                </p>

                <div>
                  <h4 className="text-xs font-mono text-white/50 mb-3">Key Takeaways</h4>
                  <ul className="space-y-3">
                    {activeInsight.takeaways.map((point, idx) => (
                      <li key={point} className="flex items-start gap-3 text-sm md:text-base text-white/85 leading-relaxed">
                        <span className="font-mono text-xs text-[#00d2ff] pt-1 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-white/55">
                  Want us to audit this across your ad account?
                </p>
                <Link
                  to="/strategy-call"
                  onClick={() => setActiveInsight(null)}
                  className="px-5 py-2.5 rounded-md bg-white text-black hover:bg-[#00d2ff] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Book a Strategy Call
                </Link>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

function Shape({ type, color }: { type: string; color: string }) {
  if (type === "flower") {
    return (
      <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1">
        <div className={`w-full h-full ${color} rounded-full`} />
        <div className={`w-full h-full ${color} rounded-full`} />
        <div className={`w-full h-full ${color} rounded-full`} />
        <div className={`w-full h-full ${color} rounded-full`} />
      </div>
    );
  }

  if (type === "stack") {
    return (
      <div className="w-full h-full flex flex-col gap-1">
        <div className={`h-1/3 w-full ${color} rounded-xl`} />
        <div className={`h-1/3 w-full ${color} rounded-xl`} />
        <div className={`h-1/3 w-full ${color} rounded-xl`} />
      </div>
    );
  }

  if (type === "wave") {
    return (
      <div className="w-full h-full flex gap-1">
        <div className={`w-1/3 h-full ${color} rounded-full`} />
        <div className={`w-1/3 h-full ${color} rounded-full transform translate-y-2`} />
        <div className={`w-1/3 h-full ${color} rounded-full`} />
      </div>
    );
  }

  if (type === "wave-alt") {
    return (
      <div className="w-full h-full flex gap-1 items-center">
        <div className={`w-1/3 h-2/3 ${color} rounded-full`} />
        <div className={`w-1/3 h-full ${color} rounded-full`} />
        <div className={`w-1/3 h-2/3 ${color} rounded-full`} />
      </div>
    );
  }

  return <div className={`w-full h-full ${color} rounded-xl`} />;
}
