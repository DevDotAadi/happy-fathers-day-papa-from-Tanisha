"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HiddenHeart } from "./GameHiddenHearts";

interface TimelineEvent {
  year: string;
  text: string;
}

const events: TimelineEvent[] = [
  { year: "2008", text: "My hero carried me." },
  { year: "2012", text: "My hero guided me." },
  { year: "2016", text: "My hero sacrificed." },
  { year: "2020", text: "My hero supported." },
  { year: "2025", text: "My hero still stands beside me." },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress inside the timeline container to animate the line drawing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Smooth line scaling transform
  const lineHeight = useTransform(scrollYProgress, [0, 0.95], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative py-24 px-6 bg-warm-cream/50 overflow-hidden select-none">
      {/* Decorative stars */}
      <div className="absolute top-10 right-10 text-xl opacity-20">⭐</div>
      <div className="absolute bottom-10 left-10 text-xl opacity-20">⭐</div>

      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-warm-brown font-sans mb-3">
            Our Journey Together
          </h2>
          <p className="text-sm md:text-base text-warm-brown/60 tracking-widest uppercase">
            A Timeline of Love
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Central Line Base (dotted) */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 border-l-2 border-dashed border-warm-brown/20" />

          {/* Central Line Animated Overlay (filled) */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1/2 top-0 -translate-x-1/2 w-0.5 bg-warm-brown"
          />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {events.map((event, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-center">
                  
                  {/* Left spacing / Node content */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? "md:justify-end" : "md:justify-start"} justify-center px-4 md:px-8 order-2 ${isEven ? "md:order-1" : "md:order-3"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40, y: 10 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                      className="bg-white hover:bg-buttery/20 p-6 rounded-2xl shadow-sm border border-warm-brown/5 max-w-sm w-full transition-colors duration-300"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl font-bold font-sans text-warm-brown">
                          {event.year}
                        </span>
                        <span className="text-red-500 animate-heart-pulse">❤️</span>
                      </div>
                      <p className="text-lg text-warm-brown/80 font-handwritten leading-relaxed font-semibold">
                        "{event.text}"
                      </p>
                    </motion.div>
                  </div>

                  {/* Bullet Center Indicator */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center order-1 md:order-2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="w-5 h-5 bg-white border-4 border-warm-brown rounded-full shadow-md flex items-center justify-center"
                    >
                      <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                    </motion.div>
                  </div>

                  {/* Right space matching width */}
                  <div className={`w-full md:w-1/2 hidden md:block order-3 ${isEven ? "md:order-3" : "md:order-1"}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <HiddenHeart id="heart-timeline" className="top-8 right-8" />
    </section>
  );
}
