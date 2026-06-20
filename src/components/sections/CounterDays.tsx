"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Heart, Calendar } from "lucide-react";

export default function CounterDays() {
  // Updated child birthdate: June 5th, 2006
  const [birthdate, setBirthdate] = useState("2006-06-05");
  const [daysCount, setDaysCount] = useState(0);

  // Motion values for smooth incrementing animation
  const countMotion = useMotionValue(0);
  const roundedCount = useTransform(countMotion, (latest) => Math.round(latest));

  useEffect(() => {
    const today = new Date();
    const birth = new Date(birthdate);
    
    // Calculate difference in milliseconds
    const diffTime = Math.abs(today.getTime() - birth.getTime());
    // Convert to days
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    setDaysCount(totalDays);

    // Animate from 0 to the calculated days
    const controls = animate(countMotion, totalDays, {
      duration: 2.0,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [birthdate, countMotion]);

  // Read current motion value as text during animation
  const [displayCount, setDisplayCount] = useState(0);
  useEffect(() => {
    const unsubscribe = roundedCount.on("change", (latest) => {
      setDisplayCount(latest);
    });
    return () => unsubscribe();
  }, [roundedCount]);

  return (
    <section className="relative py-24 px-6 bg-warm-cream flex flex-col items-center justify-center select-none overflow-hidden">
      {/* Background soft particles */}
      <div className="absolute top-10 left-10 text-red-500/5 text-5xl">❤️</div>
      <div className="absolute bottom-10 right-10 text-red-500/5 text-5xl">❤️</div>

      <div className="max-w-md w-full bg-white rounded-2xl p-8 border-4 border-warm-brown shadow-[6px_6px_0px_0px_rgba(139,94,60,1)] flex flex-col items-center text-center">
        
        {/* Pulsing Heart Circle */}
        <div className="relative w-44 h-44 flex items-center justify-center mb-6">
          <div className="absolute inset-0 bg-red-100 rounded-full animate-heart-pulse opacity-60" />
          <div className="absolute inset-4 bg-red-200/50 rounded-full animate-pulse" />
          
          <Heart className="absolute w-36 h-36 text-red-500/10 fill-red-500/5" />

          {/* Number text on top of heart */}
          <div className="relative z-10 font-mono">
            <span className="text-4xl md:text-5xl font-extrabold text-warm-brown block tracking-tight">
              {displayCount.toLocaleString()}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-warm-brown/50 font-bold block mt-1">
              DAYS LOADED
            </span>
          </div>
        </div>

        {/* Counter Info */}
        <h3 className="text-xl md:text-2xl font-bold text-warm-brown font-sans mb-3">
          Days you've made my life better
        </h3>
        
        <p className="text-sm text-warm-brown/60 leading-relaxed mb-8 max-w-xs font-medium">
          Approximately calculated from the day I was born until today. Thank you for every single day, Papa.
        </p>

        {/* Date Selector input for customization */}
        <div className="w-full border-t-2 border-dashed border-warm-brown/20 pt-6">
          <label className="flex items-center justify-center gap-1.5 text-[10px] font-mono font-bold text-warm-brown/50 uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5" />
            CUSTOM BIRTH DATE
          </label>
          
          <input
            type="date"
            value={birthdate}
            onChange={(e) => {
              if (e.target.value) setBirthdate(e.target.value);
            }}
            max={new Date().toISOString().split("T")[0]}
            className="w-full max-w-[220px] px-4 py-2 bg-warm-cream/50 border-2 border-warm-brown rounded-lg text-warm-brown font-mono font-bold text-center focus:outline-none cursor-pointer text-xs"
          />
        </div>
      </div>
    </section>
  );
}
