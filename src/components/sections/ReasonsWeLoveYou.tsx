"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, X } from "lucide-react";

const reasons: string[] = [
  "Because you never gave up, no matter how tough the path.",
  "Because you always protected us before we even knew danger.",
  "Because your love is unconditional and infinite.",
  "Because your sacrifices built the foundation of our future.",
  "Because your hugs make everything okay in an instant.",
  "Because home feels complete when you're around.",
  "Because you're our hero, yesterday, today, and forever.",
  "Because you always believe in my dreams, even when I doubt them.",
  "Because you worked day and night to give us the best life.",
  "Because your laugh fills the house with pure, genuine joy.",
  "Because you are the strongest person I will ever know.",
  "Because you taught me how to stand tall with integrity.",
  "Because you forgive my mistakes and guide me to do better.",
  "Because your advice is always filled with quiet wisdom.",
  "Because you choose our comfort over your own, every single time.",
  "Because you hold my hand through every storm of life.",
  "Because you never count your favors or highlight your struggles.",
  "Because you made our childhood feel like a magical adventure.",
  "Because you are my ultimate safety net when things go wrong.",
  "Because you are patient even when I am difficult or stubborn.",
  "Because your silent sacrifices speak volumes of your love.",
  "Because you taught me the value of honest hard work.",
  "Because you celebrate my tiniest achievements with pride.",
  "Because you listen to me without any judgment.",
  "Because you shield us from the worries of the world.",
  "Because you show us what true strength looks like in silence.",
  "Because your support is my greatest shield in life.",
  "Because you check on me when I am silent or worried.",
  "Because you hide your struggles just to keep us smiling.",
  "Because you make every house feel warm, cozy, and complete.",
  "Because you taught me how to respect others and be humble.",
  "Because you are the quiet, sturdy anchor of our family.",
  "Because you never ask for anything in return for your love.",
  "Because your hugs dissolve all my stress and anxiety.",
  "Because your presence makes me feel secure and loved.",
  "Because you are the first person I want to share good news with.",
  "Because you make beautiful memories out of simple things.",
  "Because you have a heart of pure gold.",
  "Because your guidance shaped my entire path in life.",
  "Because you are a gentleman of character, pride, and honor.",
  "Because you taught me to choose kindness over arguments.",
  "Because you lead our family by example, not just words.",
  "Because you are always on our side, no matter what.",
  "Because your smile makes my day brighter in an instant.",
  "Because you taught me how to get back up after falling down.",
  "Because you love me for exactly who I am.",
  "Because you have given us a life full of beautiful moments.",
  "Because you are my first and forever role model.",
  "Because you never let us feel any lack of support or care.",
  "Because you are, quite simply, the best Papa in the universe."
];

export default function ReasonsWeLoveYou() {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedReason, setSelectedReason] = useState<{ text: string; index: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1024);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (typeof window !== "undefined") {
        setContainerWidth(window.innerWidth);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay effect
  useEffect(() => {
    if (isHovered || isDragging || selectedReason || isAutoplayPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reasons.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, isDragging, selectedReason, isAutoplayPaused]);

  if (!mounted) return null;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % reasons.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + reasons.length) % reasons.length);
  };

  const toggleAutoplay = () => {
    setIsAutoplayPaused((prev) => !prev);
  };

  const handleDragEnd = (event: any, info: any) => {
    setIsDragging(false);
    const threshold = 50; // drag offset threshold
    if (info.offset.x < -threshold) {
      nextSlide();
    } else if (info.offset.x > threshold) {
      prevSlide();
    }
  };

  const isMobile = containerWidth < 768;
  const cardWidth = isMobile ? 200 : 240;
  const gap = 16;
  const visibleWidth = Math.min(1024, containerWidth);
  const trackOffset = (visibleWidth / 2) - (activeIndex * (cardWidth + gap)) - (cardWidth / 2);

  return (
    <section className="relative py-24 px-6 bg-warm-cream overflow-hidden select-none flex flex-col items-center">
      {/* Header */}
      <div className="max-w-xl w-full text-center mb-12 relative z-10">
        <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
          [ LEVEL 3: PROJECTOR CAROUSEL ]
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-3 tracking-tight">
          50 Reasons We Love You
        </h2>
        <p className="text-sm md:text-base font-handwritten text-warm-brown/70 text-xl">
          "A moving film reel of appreciation. Swipe or use controls to browse, click active slide to project fullscreen."
        </p>
      </div>

      {/* Film Projector Cabinet Box - CRT/Arcade styled */}
      <div
        className="projector-container relative w-full max-w-5xl bg-neutral-950 py-12 border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top Sprocket Holes (Film strip look) */}
        <div className="absolute top-2 inset-x-0 flex justify-around pointer-events-none opacity-80 z-10 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={`sprocket-top-${i}`} className="w-3.5 h-3.5 bg-white border border-warm-brown/40 rounded-sm flex-shrink-0 mx-1.5" />
          ))}
        </div>

        {/* Viewport window containing the track */}
        <div className="relative h-44 overflow-hidden flex items-center">
          <motion.div
            drag="x"
            dragConstraints={{ left: trackOffset, right: trackOffset }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            animate={{ x: trackOffset }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="flex gap-4 absolute cursor-grab active:cursor-grabbing items-center px-4"
            style={{ width: "max-content" }}
          >
            {reasons.map((text, idx) => {
              const isActive = idx === activeIndex;
              const isPrev = idx === (activeIndex - 1 + reasons.length) % reasons.length;
              const isNext = idx === (activeIndex + 1) % reasons.length;

              return (
                <motion.div
                  key={`slide-${idx}`}
                  onClick={() => {
                    if (isActive) {
                      setSelectedReason({ text, index: idx + 1 });
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  animate={{
                    scale: isActive ? 1.05 : 0.88,
                    opacity: isActive ? 1.0 : (isPrev || isNext ? 0.6 : 0.25),
                    zIndex: isActive ? 10 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  className={`w-[200px] sm:w-[240px] h-[140px] flex-shrink-0 bg-white border-3 ${
                    isActive ? "border-red-400 shadow-[4px_4px_0px_#fca5a5] bg-red-50/5" : "border-warm-brown/75 bg-white"
                  } p-3 flex flex-col justify-between rounded-xl shadow-md cursor-pointer transition-colors duration-200`}
                >
                  <div className="flex justify-between items-center border-b border-dashed border-warm-brown/20 pb-1 font-mono text-[9px] font-bold text-warm-brown/40">
                    <span>SLIDE #{idx + 1}</span>
                    <Heart className={`w-3.5 h-3.5 ${isActive ? "text-red-500 fill-red-500 animate-pulse" : "text-warm-brown/30"}`} />
                  </div>
                  
                  <p className="font-handwritten text-sm text-warm-brown leading-snug font-bold line-clamp-3 my-2 text-center">
                    "{text}"
                  </p>

                  <div className="text-right text-[8px] font-mono font-bold text-warm-brown/30">
                    {isActive ? "[ CLICK TO PROJECT ]" : "[ CLICK TO FOCUS ]"}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Sprocket Holes (Film strip look) */}
        <div className="absolute bottom-2 inset-x-0 flex justify-around pointer-events-none opacity-80 z-10 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={`sprocket-bottom-${i}`} className="w-3.5 h-3.5 bg-white border border-warm-brown/40 rounded-sm flex-shrink-0 mx-1.5" />
          ))}
        </div>

        {/* Bezel details for projection edge fades */}
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-neutral-950 to-transparent pointer-events-none z-20" />
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-neutral-950 to-transparent pointer-events-none z-20" />
      </div>

      {/* Control Panel underneath the Cabinet */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-5xl mt-6 px-4 gap-4 z-10">
        {/* Left controls: Slide count */}
        <div className="font-mono text-xs font-bold text-warm-brown/70 bg-white border-2 border-warm-brown px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_#8B5E3C] min-w-[120px] text-center">
          SLIDE: <span className="text-red-500 font-extrabold">{activeIndex + 1}</span> / {reasons.length}
        </div>

        {/* Center controls: Reel Buttons */}
        <div className="flex gap-3 items-center">
          <button
            onClick={prevSlide}
            className="w-10 h-10 flex items-center justify-center bg-white border-2 border-warm-brown hover:bg-pastel-yellow/30 rounded-full text-warm-brown font-bold text-lg transition-all cursor-pointer shadow-[2px_2px_0px_#8B5E3C] active:translate-y-0.5 active:shadow-[1px_1px_0px_#8B5E3C]"
            title="Previous Slide"
          >
            ←
          </button>
          
          <button
            onClick={toggleAutoplay}
            className="px-4 py-2 bg-white border-2 border-warm-brown hover:bg-pastel-yellow/30 rounded-lg text-warm-brown font-mono text-xs font-bold transition-all cursor-pointer shadow-[2px_2px_0px_#8B5E3C] active:translate-y-0.5 active:shadow-[1px_1px_0px_#8B5E3C] min-w-[100px] text-center"
          >
            {isAutoplayPaused ? "PLAY REEL" : "PAUSE REEL"}
          </button>

          <button
            onClick={nextSlide}
            className="w-10 h-10 flex items-center justify-center bg-white border-2 border-warm-brown hover:bg-pastel-yellow/30 rounded-full text-warm-brown font-bold text-lg transition-all cursor-pointer shadow-[2px_2px_0px_#8B5E3C] active:translate-y-0.5 active:shadow-[1px_1px_0px_#8B5E3C]"
            title="Next Slide"
          >
            →
          </button>
        </div>

        {/* Right controls: Progress Bar */}
        <div className="w-full sm:w-48 bg-white border-2 border-warm-brown h-6 rounded-lg p-0.5 shadow-[2px_2px_0px_#8B5E3C] overflow-hidden flex items-center">
          <motion.div
            className="h-full bg-red-400 rounded-sm"
            animate={{ width: `${((activeIndex + 1) / reasons.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Slide Projection details modal */}
      <AnimatePresence>
        {selectedReason && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedReason(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFFFC] p-8 rounded-xl border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] max-w-md w-full relative text-center flex flex-col items-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedReason(null)}
                className="absolute top-4 right-4 p-1 border-2 border-warm-brown hover:bg-buttery rounded-lg text-warm-brown transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex gap-1.5 items-center mb-6 font-mono text-xs font-bold text-warm-brown/40">
                <Sparkles className="w-4 h-4 text-yellow-500 animate-spin" />
                <span>PROJECTOR FILM SLIDE #{selectedReason.index}</span>
                <Sparkles className="w-4 h-4 text-yellow-500 animate-spin" />
              </div>

              {/* Glowing Heart logo */}
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-6 border-2 border-warm-brown shadow-[2px_2px_0px_#8B5E3C]">
                <Heart className="w-6 h-6 fill-red-500 text-red-500 animate-pulse" />
              </div>

              {/* Reason text in large handwritten styling */}
              <p className="font-handwritten text-xl md:text-2xl text-warm-brown leading-relaxed font-bold mb-8 px-4">
                "{selectedReason.text}"
              </p>

              <button
                onClick={() => setSelectedReason(null)}
                className="px-6 py-2.5 bg-warm-brown text-white font-mono font-bold rounded-lg border-2 border-warm-brown shadow-[2px_2px_0px_0px_rgba(253,246,200,1)] hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs"
              >
                CLOSE SLIDE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
