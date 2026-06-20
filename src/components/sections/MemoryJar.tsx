"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Heart } from "lucide-react";
import { HiddenHeart } from "./GameHiddenHearts";

const memories = [
  "The time you held my hand tightly when crossing that busy road, making me feel safe.",
  "How you spent hours teaching me how to ride a bicycle, running patiently behind me.",
  "The look of pure pride in your eyes during my graduation ceremony.",
  "The late-night ice cream runs we did when everyone else was fast asleep.",
  "The quiet, deep talks we had on the balcony under the starry sky.",
  "How you stayed up all night holding a cool damp cloth on my forehead when I had a high fever.",
  "The silly, corny jokes you tell just to lighten the mood at the dinner table.",
  "The way you carried me on your shoulders at the busy parade so I could see over the crowd.",
  "How you spent your hard-earned savings to buy me my very first laptop for my studies.",
  "The warmth of your hand when you guided me through my nervous first day of school.",
  "Your reassuring nod when I was shivering with fear before going on stage.",
  "The rainy afternoon we shared hot tea and you told me stories of your own childhood.",
  "The cold early mornings you woke up early just to drive me to my exam centers.",
  "How you silently repaired my broken toys and packed my heavy school bags.",
  "The time you stood by me when I made a massive mistake, saying: 'It's okay, we will fix it together.'",
  "Your gentle, reassuring voice saying: 'I am proud of you, my girl' when I felt like a failure.",
  "The road trips we took, listening to your favorite old nostalgic songs on the car radio.",
  "How you packed extra snacks in my bag because you worried I would get hungry during trips.",
  "The quiet way you ensure everyone in the house has eaten before you sit down to eat yourself.",
  "The absolute security I feel just hearing your footsteps and knowing you are home.",
  "The first time I cooked for you, and you ate it with a giant smile, saying it was the best.",
  "The way you polished my school shoes to make sure they shined perfectly for my assembly.",
  "Our morning walks together where you pointed out the birds and taught me about nature.",
  "How you always leave the porch light on for me when I am coming home late.",
  "The quiet times we sat in silence, reading or thinking, just enjoying each other's company.",
  "The warm jacket you wrapped over my shoulders when it suddenly got chilly outside.",
  "The stories you shared of your early struggles, which inspired me to never give up on my dreams.",
  "How you defended my life choices and dreams when others doubted them.",
  "Your giant, warm bear hugs that make all my life worries disappear in a second.",
  "The simple, beautiful fact that you are always my home, no matter how far I wander."
];

export default function MemoryJar() {
  const [selectedMemory, setSelectedMemory] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [lastIndex, setLastIndex] = useState<number | null>(null);

  const drawMemory = () => {
    setIsShaking(true);
    
    // Choose a random memory, avoiding immediate repeat
    setTimeout(() => {
      let newIdx = Math.floor(Math.random() * memories.length);
      while (newIdx === lastIndex) {
        newIdx = Math.floor(Math.random() * memories.length);
      }
      setLastIndex(newIdx);
      setSelectedMemory(memories[newIdx]);
      setIsShaking(false);
    }, 600); // Shake duration
  };

  return (
    <section className="relative py-24 px-6 bg-warm-cream flex flex-col items-center justify-center select-none overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-10 right-12 text-warm-brown/5 text-4xl font-handwritten">☁️</div>

      <div className="max-w-md w-full text-center flex flex-col items-center">
        {/* Header */}
        <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
          [ LEVEL 5: MEMORY JAR ]
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-2 tracking-tight">
          Papa's Memory Jar
        </h2>
        <p className="text-sm md:text-base font-handwritten text-warm-brown/70 text-xl mb-12">
          "Tap the jar to retrieve a warm memory from our life notebook."
        </p>

        {/* Glass Jar SVG Wrapper */}
        <motion.div
          animate={isShaking ? {
            rotate: [-5, 5, -5, 5, -3, 3, 0],
            y: [-3, 3, -2, 2, 0]
          } : {}}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          onClick={drawMemory}
          className="relative w-56 h-72 cursor-pointer group flex items-center justify-center"
        >
          {/* Glowing hearts in jar */}
          <div className="absolute inset-x-8 bottom-8 top-16 overflow-hidden pointer-events-none z-10">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-red-400/30 text-lg"
                style={{
                  left: `${15 + i * 18}%`,
                  bottom: `${10 + Math.sin(i) * 20}%`
                }}
                animate={{
                  y: [0, -15, 0],
                  scale: [0.9, 1.1, 0.9],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 2.5 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                ❤️
              </motion.div>
            ))}
          </div>

          {/* SVG Jar Illustration */}
          <svg viewBox="0 0 100 130" className="w-full h-full drop-shadow-xl text-warm-brown fill-transparent">
            {/* Lid */}
            <motion.path
              d="M32 20 L68 20 A 4 4 0 0 1 72 24 L72 27 A 2 2 0 0 1 70 29 L30 29 A 2 2 0 0 1 28 27 L28 24 A 4 4 0 0 1 32 20 Z"
              fill="#8B5E3C"
              animate={isShaking ? { y: -8, rotate: -5 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3 }}
              className="group-hover:fill-warm-brown/85 transition-colors"
            />
            {/* Neck of the jar */}
            <path d="M33 29 H67 V35 H33 Z" fill="rgba(139, 94, 60, 0.1)" stroke="#8B5E3C" strokeWidth="2.5" />
            
            {/* Main Jar Body */}
            <path
              d="M33 35 C22 35 15 45 15 60 L15 105 C15 118 22 125 35 125 L65 125 C78 125 85 118 85 105 L85 60 C85 45 78 35 67 35 Z"
              fill="rgba(255, 255, 255, 0.55)"
              stroke="#8B5E3C"
              strokeWidth="2.5"
              className="group-hover:fill-white/70 transition-colors"
            />
            
            {/* Jar label */}
            <path d="M28 55 H72 V90 H28 Z" fill="#FDF6C8" stroke="#8B5E3C" strokeWidth="1.5" strokeDasharray="3 3" />
            
            {/* Label Text - drawn with vector paths to be fully responsive */}
            <text x="50" y="76" fill="#8B5E3C" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              MEMORIES
            </text>
            
            {/* Reflections */}
            <path d="M20 55 C20 48 23 40 30 38" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M80 60 V100" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Jar Instruction Text */}
        <p className="text-xs uppercase tracking-widest font-bold text-warm-brown/40 mt-4">
          Click Jar to Open
        </p>
      </div>

      {/* Memory Note Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30, rotate: -3 }}
              animate={{ scale: 1, y: 0, rotate: 1 }}
              exit={{ scale: 0.8, y: 30, rotate: -3 }}
              transition={{ type: "spring", damping: 20, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFFFC] p-8 rounded-xl border-4 border-warm-brown shadow-[6px_6px_0px_0px_rgba(139,94,60,1)] max-w-sm w-full relative text-center flex flex-col items-center cursor-default"
            >
              {/* Notebook binding styling (holes) at top */}
              <div className="flex gap-2 mb-6 pointer-events-none">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full bg-warm-brown/15 shadow-inner" />
                ))}
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 p-1 border-2 border-warm-brown hover:bg-buttery rounded-lg text-warm-brown transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Heart logo */}
              <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4 border-2 border-warm-brown">
                <Heart className="w-5 h-5 fill-red-500 text-red-500 animate-pulse" />
              </div>

              {/* Memory message */}
              <p className="font-handwritten text-xl md:text-2xl text-warm-brown leading-relaxed font-semibold mb-6">
                "{selectedMemory}"
              </p>

              <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider text-warm-brown/50 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                <span>CHERISHED MOMENT</span>
              </div>

              {/* Next Memory trigger */}
              <button
                onClick={drawMemory}
                className="mt-6 px-5 py-2 bg-warm-brown text-white font-mono font-bold rounded-lg border-2 border-warm-brown shadow-[2px_2px_0px_0px_rgba(253,246,200,1)] hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs"
              >
                DRAW ANOTHER
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <HiddenHeart id="heart-jar" className="bottom-4 left-4" />
    </section>
  );
}
