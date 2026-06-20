"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";
import { HiddenHeart } from "./GameHiddenHearts";

interface LandingHeroProps {
  onOpen: () => void;
}

export default function LandingHero({ onOpen }: LandingHeroProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleOpen = () => {
    setIsRevealed(true);
    // Dispatch the piano music trigger event
    window.dispatchEvent(new Event("play-piano-music"));
    
    // Allow animation to complete before removing from DOM
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-warm-cream select-none overflow-hidden"
      animate={isRevealed ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
    >
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-buttery/30 via-warm-cream to-pastel-yellow/30 pointer-events-none" />

      {/* Twinkle & Drift style definition */}
      <style jsx>{`
        @keyframes floatCorner {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          50% { transform: translateY(-15px) rotate(10deg) scale(1.1); }
        }
        .anim-corner-heart {
          animation: floatCorner 5s ease-in-out infinite;
        }
      `}</style>

      {/* Floating stars & hearts in corners on landing cover (preventing center text overlap) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { left: "8%", top: "12%", size: "text-2xl", delay: "0s" },
          { left: "88%", top: "10%", size: "text-3xl", delay: "1.5s" },
          { left: "6%", top: "72%", size: "text-3xl", delay: "0.8s" },
          { left: "85%", top: "78%", size: "text-2xl", delay: "2.2s" },
          { left: "18%", top: "82%", size: "text-lg", delay: "1.2s" },
          { left: "80%", top: "65%", size: "text-xl", delay: "0.5s" },
        ].map((h, i) => (
          <div
            key={i}
            className={`absolute text-red-500/15 anim-corner-heart ${h.size}`}
            style={{
              left: h.left,
              top: h.top,
              animationDelay: h.delay,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 text-center px-6 max-w-3xl flex flex-col items-center">
        {/* Animated doodle clouds */}
        <motion.div
          className="w-24 h-12 text-warm-brown/10 mb-4"
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 50" fill="currentColor">
            <path d="M 20 40 a 20 20 0 0 1 20 -20 a 25 25 0 0 1 45 -5 a 15 15 0 0 1 15 15 a 15 15 0 0 1 -15 15 Z" />
          </svg>
        </motion.div>

        {/* Large Emotion Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="text-4xl md:text-7xl font-bold tracking-tight text-warm-brown drop-shadow-sm font-sans mb-6"
        >
          HAPPY FATHER'S DAY <span className="text-red-500 animate-pulse">❤️</span>
        </motion.h1>

        {/* Pixar-style Heartbreakingly Beautiful Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.5 }}
          className="text-lg md:text-2xl text-warm-brown/80 font-handwritten leading-relaxed max-w-xl mb-12"
        >
          "To the man who gave us everything before we even knew what sacrifice meant."
        </motion.p>

        {/* Open My Heart Button */}
        <motion.button
          onClick={handleOpen}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.08, boxShadow: "0px 10px 20px rgba(139, 94, 60, 0.15)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="relative group flex items-center gap-3 px-8 py-4 bg-warm-brown text-white text-lg font-medium rounded-full shadow-lg cursor-pointer select-none overflow-hidden"
        >
          {/* Subtle button glare shine */}
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          
          <Heart className="w-5 h-5 fill-white text-white group-hover:animate-bounce" />
          Open My Heart
        </motion.button>
      </div>

      {/* Frame border detailing */}
      <div className="absolute inset-4 border-2 border-dashed border-warm-brown/10 rounded-3xl pointer-events-none" />
      <HiddenHeart id="heart-hero" className="top-8 left-8" />
    </motion.div>
  );
}
