"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { X, Heart, Sparkles } from "lucide-react";

// Individual Hidden Heart element that can be placed anywhere
export function HiddenHeart({ id, className = "" }: { id: string; className?: string }) {
  const [isFound, setIsFound] = useState(false);

  useEffect(() => {
    // Check if already found in localStorage
    const foundHearts = JSON.parse(localStorage.getItem("found-hearts") || "[]");
    if (foundHearts.includes(id)) {
      setIsFound(true);
    }

    const handleReset = () => setIsFound(false);
    window.addEventListener("reset-hidden-hearts", handleReset);
    return () => window.removeEventListener("reset-hidden-hearts", handleReset);
  }, [id]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFound) return;
    setIsFound(true);

    // Save to localStorage
    const foundHearts = JSON.parse(localStorage.getItem("found-hearts") || "[]");
    if (!foundHearts.includes(id)) {
      foundHearts.push(id);
      localStorage.setItem("found-hearts", JSON.stringify(foundHearts));
    }

    // Trigger custom event
    window.dispatchEvent(new CustomEvent("hidden-heart-found", { detail: { id } }));

    // Small local confetti burst
    confetti({
      particleCount: 20,
      spread: 30,
      origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
    });
  };

  if (isFound) return null;

  return (
    <motion.button
      onClick={handleClick}
      className={`absolute w-5 h-5 cursor-pointer text-red-500/20 hover:text-red-500/60 active:scale-90 transition-colors z-20 focus:outline-none ${className}`}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Heart className="w-full h-full fill-current" />
    </motion.button>
  );
}

export default function GameHiddenHearts() {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [showReward, setShowReward] = useState(false);
  const totalHearts = 5; // Reduced from 7 since Timeline and Quiz are removed

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("found-hearts") || "[]");
    setFoundIds(saved.filter((id: string) => !["heart-timeline", "heart-quiz"].includes(id)));

    const handleHeartFound = (e: Event) => {
      const customEvent = e as CustomEvent<{ id: string }>;
      const id = customEvent.detail.id;

      setFoundIds((prev) => {
        if (prev.includes(id)) return prev;
        const updated = [...prev, id];
        
        if (updated.length === totalHearts) {
          setTimeout(() => {
            setShowReward(true);
            confetti({
              particleCount: 200,
              spread: 100,
              origin: { y: 0.5 },
            });
          }, 500);
        }
        return updated;
      });
    };

    window.addEventListener("hidden-heart-found", handleHeartFound);
    return () => window.removeEventListener("hidden-heart-found", handleHeartFound);
  }, []);

  const handleResetGame = () => {
    localStorage.removeItem("found-hearts");
    setFoundIds([]);
    setShowReward(false);
    window.dispatchEvent(new Event("reset-hidden-hearts"));
  };

  return (
    <>
      {/* Sticky floating indicator (bottom-left) - Arcade styling */}
      <AnimatePresence>
        {foundIds.length > 0 && foundIds.length < totalHearts && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-6 z-40 bg-pastel-yellow border-2 border-warm-brown px-4 py-2 rounded-lg shadow-[4px_4px_0px_0px_rgba(139,94,60,1)] flex items-center gap-2 font-mono font-bold text-warm-brown select-none text-xs"
          >
            <span className="text-red-500 animate-pulse">💖</span>
            <span>HEARTS FOUND: {foundIds.length}/{totalHearts}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hug Illustration reward modal - Arcade styling */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white rounded-2xl p-8 max-w-lg w-full border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] relative text-center"
            >
              {/* Close button */}
              <button
                onClick={() => setShowReward(false)}
                className="absolute top-4 right-4 p-1 border-2 border-warm-brown hover:bg-buttery rounded-lg text-warm-brown transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-30" />
                  <div className="absolute inset-2 bg-red-200 rounded-full opacity-40 animate-pulse" />
                  
                  <svg viewBox="0 0 100 100" className="w-24 h-24 text-red-500 fill-current relative z-10">
                    <path d="M50 85 C50 85 20 60 20 37.5 C20 22.5 32.5 12.5 45 22.5 C47.5 24.5 50 27.5 50 27.5 C50 27.5 52.5 24.5 55 22.5 C67.5 12.5 80 22.5 80 37.5 C80 60 50 85 50 85 Z" className="opacity-90" />
                    <path d="M35,45 C35,38 45,35 50,45 C55,35 65,38 65,45 C65,55 50,70 50,70 C50,70 35,55 35,45 Z" fill="#FFFDF5" />
                    <path d="M42,50 C42,46 48,44 50,50 C52,44 58,46 58,50 C58,57 50,66 50,66 C50,66 42,57 42,50 Z" fill="#8B5E3C" className="opacity-80" />
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-bold font-sans text-warm-brown mb-3 tracking-tight">
                YOU FOUND ALL HEARTS! 💖
              </h3>
              
              <div className="bg-buttery/20 border-2 border-dashed border-warm-brown/30 p-5 rounded-xl mb-6">
                <p className="font-handwritten text-xl md:text-2xl text-warm-brown leading-relaxed font-semibold">
                  "No matter how old I become,
                  <br />
                  your arms will always be my safest place,
                  <br />
                  and your hug, my favorite home."
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-warm-brown/60 mb-6 font-mono font-bold">
                <Sparkles className="w-4 h-4 text-yellow-500 animate-spin" />
                <span>UNLOCKED: DAD'S GOLDEN HUG</span>
                <Sparkles className="w-4 h-4 text-yellow-500 animate-spin" />
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setShowReward(false)}
                  className="px-6 py-2.5 bg-warm-brown text-white font-mono font-bold rounded-lg border-2 border-warm-brown shadow-[3px_3px_0px_0px_rgba(253,246,200,1)] hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs"
                >
                  CHERISH
                </button>
                <button
                  onClick={handleResetGame}
                  className="px-6 py-2.5 bg-warm-cream hover:bg-buttery/20 text-warm-brown font-mono font-bold rounded-lg border-2 border-warm-brown hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs"
                >
                  RESET
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
