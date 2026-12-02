import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

import { Link } from "react-router-dom";

interface Partner {
  id: number;
  name: string;
  videoUrl: string;
  clientUrl: string;
}

export default function Hero() {
  const [partners, setPartners] = useState<Partner[]>([
    { id: 1, name: "grazia stone", videoUrl: "https://res.cloudinary.com/dxfgeowvx/video/upload/v1789470128/interior_design__igzbig.mov", clientUrl: "#" },
    { id: 2, name: "plan my interior", videoUrl: "https://res.cloudinary.com/dxfgeowvx/video/upload/v1789470115/Doors_AI_ads_wyxe3y.mp4", clientUrl: "#" },
    { id: 3, name: "vistara infra", videoUrl: "https://res.cloudinary.com/dxfgeowvx/video/upload/v1789470089/Motion_graphics_Real_estate__a9vjjt.mp4", clientUrl: "#" },
    { id: 4, name: "zairaa jewellery", videoUrl: "https://res.cloudinary.com/dxfgeowvx/video/upload/v1789470191/ai_story_bracelet_ad_yyg7v1.mp4", clientUrl: "#" },
    { id: 5, name: "cinco living", videoUrl: "https://res.cloudinary.com/dxfgeowvx/video/upload/v1789470063/ugc_ad__hiaweb.mp4", clientUrl: "#" },
    { id: 6, name: "allen town", videoUrl: "https://res.cloudinary.com/dxfgeowvx/video/upload/v1789470178/school_ad_mbyb6i.mp4", clientUrl: "#" }
  ]);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activePartnerId, setActivePartnerId] = useState<number | null>(null);

  // Swipe / Drag left-right gesture handling to drive vertical scroll
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const startScrollY = useRef<number>(0);
  const isMouseDown = useRef(false);
  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (activePartnerId !== null) return;
    if (scrollYProgress.get() < 0.25) return;
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    startScrollY.current = window.scrollY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.touches[0];
    const diffX = touch.clientX - touchStartX.current;
    const diffY = touch.clientY - touchStartY.current;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (e.cancelable) {
        e.preventDefault();
      }
      const multiplier = isMobile ? 3.0 : 2.5;
      const targetScroll = startScrollY.current - diffX * multiplier;
      window.scrollTo(0, targetScroll);
    }
  };

  const handleTouchEnd = () => {
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (activePartnerId !== null) return;
    if (scrollYProgress.get() < 0.25) return;
    isMouseDown.current = true;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    startScrollY.current = window.scrollY;
  };

  const handleMouseDragMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || dragStartX.current === null || dragStartY.current === null) return;
    const diffX = e.clientX - dragStartX.current;
    const diffY = e.clientY - dragStartY.current;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
      const multiplier = isMobile ? 3.0 : 2.5;
      const targetScroll = startScrollY.current - diffX * multiplier;
      window.scrollTo(0, targetScroll);
    }
  };

  const handleMouseUp = () => {
    isMouseDown.current = false;
    dragStartX.current = null;
    dragStartY.current = null;
  };

  const handleMouseLeave = () => {
    isMouseDown.current = false;
    dragStartX.current = null;
    dragStartY.current = null;
  };

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 768;
    }
    return false;
  });
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Hero Text Animations
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.94]);

  // Blocks to Gallery Transition
  // 0.15 to 0.3: Blocks expand and move up
  const blocksY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3],
    ["0vh", "0vh", isMobile ? "-12vh" : "-14vh"]
  );

  const blocksContainerWidth = useTransform(
    scrollYProgress,
    [0.15, 0.3],
    [isMobile ? "78vw" : "28vw", "100vw"]
  );

  const blocksContainerPadding = useTransform(
    scrollYProgress,
    [0.15, 0.3],
    ["0px", isMobile ? "16px" : "48px"]
  );

  // Horizontal Scroll
  // 0.3 to 1: Scroll horizontally
  const xStr = isMobile
    ? `-${(partners.length - 1.3) * 60}%`
    : `-${(partners.length - 3) * 25}%`;
  const x = useTransform(scrollYProgress, [0.3, 1], ["0%", xStr]);

  const progressWidth = useTransform(scrollYProgress, [0.3, 1], ["0%", "100%"]);

  const gap = useTransform(
    scrollYProgress,
    [0.15, 0.3],
    ["2px", isMobile ? "16px" : "24px"]
  );

  // Header and Navigation visibility
  const galleryHeaderOpacity = useTransform(scrollYProgress, [0.25, 0.35], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-[600vh] bg-[#050505] text-white">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseDragMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {/* Subtle radial depth lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_20%,rgba(0,210,255,0.08),transparent_70%)]"
        />

        {/* Hero Content */}
        <motion.div
          className="text-center max-w-6xl z-10 pointer-events-none flex flex-col items-center justify-center gap-4 md:gap-5 px-6 -mt-8 md:-mt-12"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/60 text-xs md:text-sm font-medium tracking-[0.18em] flex items-center gap-2.5"
          >
            <span>Performance</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Content</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Growth</span>
          </motion.p>

          <h1 className="text-white text-[clamp(2.5rem,7.2vw,6.25rem)] leading-[0.94] font-extrabold tracking-tight px-2 font-display">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                We build brands
              </motion.div>
            </div>
            <div className="overflow-hidden pb-1">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-[#00d2ff]"
              >
                people remember.
              </motion.div>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="text-sm sm:text-base md:text-lg text-white/65 max-w-xl leading-relaxed"
          >
            Short-form video production, Meta Ads creative systems, and paid social funnels engineered for measurable revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}
            className="pt-2 pointer-events-auto"
          >
            <Link
              to="/strategy-call"
              className="bg-white text-black hover:bg-[#00d2ff] px-7 py-3.5 rounded-md text-sm font-semibold tracking-tight transition-colors duration-150 inline-flex items-center justify-center whitespace-nowrap"
            >
              Book a Strategy Call
            </Link>
          </motion.div>
        </motion.div>

        {/* Gallery Header (Visible after transition) */}
        <motion.div
          className="absolute top-20 md:top-24 left-5 md:left-12 right-5 md:right-12 z-20 flex items-end justify-between pointer-events-none"
          style={{ opacity: galleryHeaderOpacity }}
        >
          <div>
            <p className="text-xs font-mono text-[#00d2ff] tracking-wider mb-1">
              Selected Reels · 01–06
            </p>
            <h2 className="text-white text-2xl md:text-5xl font-bold tracking-tight font-display">
              Our Social Partners
            </h2>
          </div>
          <p className="hidden md:block text-xs text-white/55">
            Hover to preview · Click for theater mode
          </p>
        </motion.div>

        {/* The Transitioning Blocks / Gallery */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end overflow-visible h-[17vh] md:h-[14vh]"
          style={{
            y: blocksY,
            width: blocksContainerWidth,
            paddingLeft: blocksContainerPadding,
            paddingRight: blocksContainerPadding
          }}
        >
          <motion.div style={{ x, gap }} className="flex items-end h-full w-full">
            {partners.length > 0 ? partners.map((partner, i) => (
              <VideoCard
                key={`${partner.id}-${isMobile}`}
                partner={partner}
                index={i}
                scrollYProgress={scrollYProgress}
                isMobile={isMobile}
                activePartnerId={activePartnerId}
                onCardSelect={() => setActivePartnerId(partner.id)}
              />
            )) : null}
          </motion.div>
        </motion.div>

        {/* Gallery Scroll Progress (Visible after transition) */}
        <motion.div
          className="absolute bottom-5 md:bottom-10 left-5 md:left-auto md:right-12 flex items-center gap-3 z-20 pointer-events-none"
          style={{ opacity: galleryHeaderOpacity }}
        >
          <span className="text-[11px] font-mono tabular-nums text-white/50">Scroll</span>
          <div className="w-24 md:w-44 h-[2px] bg-white/15 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#00d2ff]"
              style={{ width: progressWidth }}
            />
          </div>
        </motion.div>

        {/* Fullscreen Immersive Player */}
        <AnimatePresence>
          {activePartnerId !== null && (
            <FullscreenPlayer
              partner={partners.find((p) => p.id === activePartnerId)!}
              onClose={() => setActivePartnerId(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function VideoCard({
  partner,
  index,
  scrollYProgress,
  isMobile,
  activePartnerId,
  onCardSelect
}: {
  partner: Partner;
  index: number;
  scrollYProgress: any;
  isMobile: boolean;
  activePartnerId: number | null;
  onCardSelect: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useMotionValueEvent(scrollYProgress, "change", (latest: number) => {
    setIsOpen(latest >= 0.3);

    // In the hero section: keep videos strictly paused
    if (latest < 0.2) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
    }
  });

  // Only play video when mouse is hovering over the card, otherwise keep paused
  useEffect(() => {
    if (!videoRef.current) return;

    if (isOpen && isHovered && activePartnerId === null) {
      videoRef.current.play().catch(() => {});
    } else {
      if (!videoRef.current.paused) {
        videoRef.current.pause();
      }
    }
  }, [isOpen, isHovered, activePartnerId]);

  useEffect(() => {
    const handleGlobalPause = () => {
      if (videoRef.current && isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener("pause-gallery-videos", handleGlobalPause);
    return () => {
      window.removeEventListener("pause-gallery-videos", handleGlobalPause);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    if (!isOpen) return;
    onCardSelect();
  };

  // Transition from block to card
  const blockWidths = ["40%", "20%", "20%", "20%"];
  const blockHeights = ["100%", "80%", "80%", "80%"];

  // Refined editorial panel tones for hero peeking state
  const panelThemes = [
    {
      card: "bg-[#d4ff00] border-t border-[#eaff66]/80 text-black",
      meta: "text-black/65",
      accent: "text-black"
    },
    {
      card: "bg-[#ff5733] border-t border-orange-200/70 text-white",
      meta: "text-white/75",
      accent: "text-white"
    },
    {
      card: "bg-[#1a1a1d] border-t border-white/20 text-white",
      meta: "text-white/60",
      accent: "text-white"
    },
    {
      card: "bg-[#00d2ff] border-t border-cyan-100/80 text-black",
      meta: "text-black/70",
      accent: "text-black"
    },
    {
      card: "bg-[#f59e0b] border-t border-amber-200/70 text-black",
      meta: "text-black/70",
      accent: "text-black"
    },
    {
      card: "bg-[#18181b] border-t border-white/20 text-white",
      meta: "text-white/60",
      accent: "text-white"
    }
  ];
  const theme = panelThemes[index % panelThemes.length];

  const initialWidth = index < 4 ? blockWidths[index] : "0vw";
  const initialHeight = index < 4 ? blockHeights[index] : "0vh";

  // Match standard 9:16 aspect ratio for mobile and desktop
  const width = useTransform(scrollYProgress, [0.15, 0.3], [initialWidth, isMobile ? "60vw" : "22vw"]);
  const height = useTransform(scrollYProgress, [0.15, 0.3], [initialHeight, isMobile ? "106.6vw" : "39vw"]);
  const borderRadius = useTransform(scrollYProgress, [0.15, 0.3], [index < 4 ? "10px 10px 0 0" : "12px", "12px"]);
  const opacity = useTransform(scrollYProgress, [0.15, 0.25], [index < 4 ? 1 : 0, 1]);

  const labelOpacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);
  const labelHeight = useTransform(scrollYProgress, [0.3, 0.4], [0, 24]);
  const labelMarginTop = useTransform(scrollYProgress, [0.3, 0.4], [0, 10]);

  const videoOpacity = useTransform(scrollYProgress, [0.18, 0.3], [0, 1.0]);
  const overlayOpacity = useTransform(scrollYProgress, [0.18, 0.3], [0, 0.35]);

  const heroPanelContentOpacity = useTransform(scrollYProgress, [0.12, 0.22], [1, 0]);

  const floatClass = !isOpen
    ? (index % 2 === 0 ? "animate-float" : "animate-float-delayed")
    : "";

  const posterUrl = partner.videoUrl.replace(/\.(mp4|mov)$/i, ".jpg");

  return (
    <motion.div className={`flex-shrink-0 flex flex-col justify-end ${floatClass}`} style={{ opacity }}>
      <motion.div
        role={isOpen ? "button" : undefined}
        tabIndex={isOpen ? 0 : -1}
        aria-label={`Watch ${partner.name} video reel`}
        onKeyDown={(e) => {
          if (isOpen && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            togglePlay();
          }
        }}
        className={`relative overflow-hidden group transition-colors duration-300 border border-white/10 ${isOpen ? "cursor-pointer" : ""} ${theme.card}`}
        style={{ width, height, borderRadius }}
        onClick={togglePlay}
        onMouseEnter={() => {
          if (isOpen) {
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => {
          setIsHovered(false);
        }}
      >
        {/* Hero Section: Editorial Panel Identity (Visible before scroll) */}
        <motion.div
          className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-between pointer-events-none z-[5]"
          style={{ opacity: heroPanelContentOpacity }}
        >
          <span className={`text-[10px] md:text-xs font-mono tabular-nums font-semibold ${theme.meta}`}>
            0{index + 1}
          </span>
          <div className="space-y-0.5">
            <span className={`text-[9px] font-mono block ${theme.meta}`}>Case Study</span>
            <h3 className={`text-xs sm:text-sm md:text-base font-bold capitalize tracking-tight font-display leading-tight truncate ${theme.accent}`}>
              {partner.name}
            </h3>
          </div>
        </motion.div>

        {/* Video Preview: Paused and hidden in hero section, plays ONLY when hovered in gallery */}
        <motion.video
          ref={videoRef}
          src={partner.videoUrl}
          poster={posterUrl}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 z-0"
          style={{ opacity: videoOpacity }}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onCanPlay={() => setIsLoading(false)}
          onLoadStart={() => setIsLoading(true)}
          onLoadedData={() => setIsLoading(false)}
          onError={(e) => {
            const target = e.currentTarget;
            if (partner.videoUrl.endsWith('.mov') && !target.src.endsWith('.mp4')) {
              target.src = partner.videoUrl.replace(/\.mov$/, '.mp4');
              target.load();
              target.play().catch(() => {});
            }
          }}
        />

        {/* Measured contrast scrim when paused */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent group-hover:opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{ opacity: overlayOpacity }}
        />

        {/* Centered Loading Indicator */}
        {isOpen && isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all z-20 pointer-events-none">
            <div className="w-9 h-9 rounded-full border-2 border-t-[#00d2ff] border-r-transparent border-b-[#00d2ff]/30 border-l-transparent animate-spin" />
          </div>
        )}

        {/* Centered Play Trigger Overlay - visible when not playing on hover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: (isOpen && (!isHovered || !isPlaying)) ? 1 : 0,
            scale: (isOpen && (!isHovered || !isPlaying)) ? 1 : 0.9
          }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 gap-2.5"
        >
          <div className="w-13 h-13 bg-black/55 backdrop-blur-md rounded-full border border-white/25 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
          <span className="text-[11px] font-medium tracking-wide text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            Hover to play
          </span>
        </motion.div>

        {isHovered && isOpen && !isMobile && (
          <motion.div
            className="fixed pointer-events-none z-50 w-20 h-20 bg-white rounded-full flex items-center justify-center text-black text-[11px] font-semibold tracking-tight text-center p-2 shadow-xl"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.16 }}
            style={{
              left: "var(--mouse-x)",
              top: "var(--mouse-y)",
              transform: "translate(-50%, -50%)"
            }}
          >
            <div className="flex flex-col items-center gap-0.5">
              <Play className="w-3.5 h-3.5 text-black fill-black ml-0.5" />
              <span>Watch</span>
            </div>
          </motion.div>
        )}
      </motion.div>

      <motion.div
        className="flex items-center justify-between gap-2 overflow-hidden"
        style={{ opacity: labelOpacity, height: labelHeight, marginTop: labelMarginTop }}
      >
        <span className="text-white/90 text-xs md:text-sm font-semibold capitalize tracking-tight font-display truncate">
          {partner.name}
        </span>
        <span className="text-[11px] font-mono tabular-nums text-white/45 shrink-0">
          0{index + 1}
        </span>
      </motion.div>
    </motion.div>
  );
}

function FullscreenPlayer({ partner, onClose }: { partner: Partner; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // Focus and handle escape key to exit immersive player
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const toggleFullscreenPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Video player for ${partner.name}`}
      className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-0 md:p-6 cursor-pointer"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Immersive Video Container */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-[100dvh] md:h-[85vh] aspect-[9/16] max-w-full bg-black md:rounded-xl overflow-hidden shadow-2xl border border-white/10 flex items-center justify-center cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          ref={videoRef}
          src={partner.videoUrl}
          autoPlay
          loop
          playsInline
          muted={isMuted}
          className="w-full h-full object-cover cursor-pointer"
          onClick={toggleFullscreenPlay}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onCanPlay={() => setIsLoading(false)}
          onError={(e) => {
            const target = e.currentTarget;
            if (partner.videoUrl.endsWith('.mov') && !target.src.endsWith('.mp4')) {
              target.src = partner.videoUrl.replace(/\.mov$/, '.mp4');
              target.load();
              target.play().catch(() => {});
            }
          }}
        />

        {/* Play/Pause indicator overlay */}
        {!isPlaying && !isLoading && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black/35 cursor-pointer"
            onClick={toggleFullscreenPlay}
          >
            <div className="w-18 h-18 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 hover:scale-105 transition-transform duration-200">
              <Play className="w-7 h-7 text-white fill-white ml-1" />
            </div>
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] pointer-events-none">
            <div className="w-10 h-10 rounded-full border-2 border-t-[#00d2ff] border-r-transparent border-b-[#00d2ff]/30 border-l-transparent animate-spin" />
          </div>
        )}

        {/* Playback Controls in bottom corner */}
        <div className="absolute bottom-5 right-5 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={toggleFullscreenPlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white backdrop-blur-md transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white backdrop-blur-md transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video player"
          className="absolute top-5 right-5 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white backdrop-blur-md transition-colors cursor-pointer md:hidden z-10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </motion.div>

      {/* Desktop Close Button outside video card */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video player"
        className="hidden md:flex absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 items-center justify-center text-white cursor-pointer backdrop-blur-md transition-colors z-50"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Now Playing Info overlay */}
      <div className="absolute bottom-6 left-6 md:left-12 flex flex-col gap-0.5 text-white z-10 max-w-sm pointer-events-none">
        <span className="text-xs font-mono text-[#00d2ff]">
          Partner Showcase · Press Esc to close
        </span>
        <h3 className="text-xl md:text-2xl font-bold capitalize tracking-tight truncate font-display">
          {partner.name}
        </h3>
      </div>
    </motion.div>
  );
}
