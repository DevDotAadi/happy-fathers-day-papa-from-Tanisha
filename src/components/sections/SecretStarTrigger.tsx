"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sun, Moon, Sparkles } from "lucide-react";

export default function SecretStarTrigger() {
  const [isNightMode, setIsNightMode] = useState(false);

  const toggleNightMode = () => {
    setIsNightMode((prev) => !prev);
  };

  return (
    <>
      {/* Normal Page Section: The Clue / Hidden Star Location */}
      <section className="relative py-24 px-6 bg-warm-cream/50 overflow-hidden select-none flex flex-col items-center">
        <div className="max-w-xl w-full text-center relative z-10">
          <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
            [ LEVEL 4: THE SECRET STAR ]
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-2 tracking-tight">
            Looking Up To The Sky
          </h2>
          <p className="text-sm md:text-base font-handwritten text-warm-brown/70 text-xl mb-12">
            "We look up at the same stars, but I've always looked up to you."
          </p>
        </div>

        {/* Arcade Console Screen card */}
        <div className="relative w-full max-w-lg aspect-[5/3] bg-white rounded-2xl border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] overflow-hidden flex flex-col justify-between p-4">
          {/* Top bezel text */}
          <div className="w-full flex justify-between items-center border-b-2 border-dashed border-warm-brown/20 pb-2 z-10 font-mono text-[9px] font-bold text-warm-brown/50">
            <span>[ SYSTEM: ACTIVE ]</span>
            <span>FIND THE SHINING STAR</span>
          </div>

          {/* Landscape Screen Area */}
          <div className="relative flex-1 bg-warm-cream/20 border-2 border-warm-brown/15 rounded-lg overflow-hidden my-3">
            {/* Vector mountain silhouette in background */}
            <div className="absolute inset-0 bg-gradient-to-t from-buttery/30 to-transparent pointer-events-none z-0" />
            
            {/* Mountain vectors */}
            <svg viewBox="0 0 100 40" className="absolute bottom-0 inset-x-0 w-full h-24 text-buttery/30 fill-current pointer-events-none z-0">
              <path d="M 0 40 L 25 15 L 50 30 L 75 10 L 100 40 Z" />
            </svg>

            {/* Glowing moon */}
            <div className="absolute top-4 left-6 text-warm-brown/10 z-0">
              <Moon className="w-10 h-10 fill-current" />
            </div>

            {/* Prompt details inside screen */}
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center z-10">
              <p className="text-xs text-warm-brown/60 font-sans max-w-[280px] font-medium leading-relaxed">
                Somewhere in the sky, a single star is glowing. Tap it to transform this page into night mode.
              </p>
            </div>

            {/* HIDDEN BLINKING ARCADE STAR BUTTON */}
            <motion.button
              onClick={toggleNightMode}
              className="absolute top-3 right-10 z-20 p-1.5 bg-transparent border-none outline-none cursor-pointer focus:outline-none"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.9, 0.3],
                rotate: [0, 20, -20, 0]
              }}
              transition={{
                duration: 2.0,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.6, opacity: 1, filter: "drop-shadow(0 0 8px #eab308)" }}
            >
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            </motion.button>
          </div>

          {/* Bottom bezel inserts */}
          <div className="w-full flex justify-between items-center pt-2 font-mono text-[9px] font-bold text-warm-brown/50 z-10">
            <span>[ CREDITS: 99 ]</span>
            <span className="animate-pulse">[ PRESS START ]</span>
          </div>

          {/* Screen glare lines */}
          <div className="absolute inset-2 border border-dashed border-warm-brown/5 rounded-lg pointer-events-none" />
        </div>
      </section>

      {/* FULLSCREEN NIGHT MODE STAR OVERLAY */}
      <AnimatePresence>
        {isNightMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#060814] flex flex-col items-center justify-center p-6 text-center select-none"
          >
            {/* Stars background generator */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
              {Array.from({ length: 60 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bg-yellow-100 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: Math.random() * 2 + 1,
                    height: Math.random() * 2 + 1,
                  }}
                  animate={{
                    opacity: [0.2, 0.9, 0.2],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: Math.random() * 3,
                  }}
                />
              ))}
            </div>

            {/* Glowing moon details */}
            <div className="absolute top-12 left-12 w-20 h-20 rounded-full bg-yellow-100/5 blur-xl pointer-events-none z-0" />
            <div className="absolute top-14 left-14 w-12 h-12 rounded-full bg-yellow-50/90 shadow-lg shadow-yellow-100/10 pointer-events-none z-0" />

            {/* Night message content */}
            <div className="relative z-10 max-w-xl flex flex-col items-center p-6 border-4 border-yellow-500/30 rounded-2xl bg-black/40 backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.15)]">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6"
              >
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400 animate-spin" style={{ animationDuration: "10s" }} />
              </motion.div>

              {/* Secret Typewriter Message */}
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.4 }}
                className="font-handwritten text-3xl md:text-5xl text-yellow-50/95 leading-relaxed font-bold mb-10 max-w-md"
              >
                "No matter how old I become,
                <br />
                I'll always look up to you."
              </motion.h3>

              {/* Close / Return button - Arcade Start Style */}
              <motion.button
                onClick={toggleNightMode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-2.5 bg-yellow-400 text-slate-950 font-mono font-bold rounded-lg border-2 border-yellow-300 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:bg-yellow-300 cursor-pointer text-xs"
              >
                <Sun className="w-4 h-4 text-slate-950 fill-slate-950" />
                RETURN TO SUNSHINE
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
