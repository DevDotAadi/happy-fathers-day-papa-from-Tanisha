"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

// Effects
import FloatingParticles from "@/components/effects/FloatingParticles";
import MusicPlayer from "@/components/effects/MusicPlayer";
import ScrollProgress from "@/components/effects/ScrollProgress";

// Sections
import LandingHero from "@/components/sections/LandingHero";
import WhenIWasLittle from "@/components/sections/WhenIWasLittle";
import LoveLetter from "@/components/sections/LoveLetter";
import MemoryGallery from "@/components/sections/MemoryGallery";
import GameCatchHearts from "@/components/sections/GameCatchHearts";
import ScratchCard from "@/components/sections/ScratchCard";
import ReasonsWeLoveYou from "@/components/sections/ReasonsWeLoveYou";
import CounterDays from "@/components/sections/CounterDays";
import MemoryJar from "@/components/sections/MemoryJar";
import SecretStarTrigger from "@/components/sections/SecretStarTrigger";
import FinalSunset from "@/components/sections/FinalSunset";
import EndFadeBlack from "@/components/sections/EndFadeBlack";
import GameHiddenHearts from "@/components/sections/GameHiddenHearts";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  // loading state timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll when the cover is active
  useEffect(() => {
    if (!isOpen || isLoading) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
    }
  }, [isOpen, isLoading]);

  return (
    <>
      <ScrollProgress />
      <MusicPlayer />
      <FloatingParticles />
      <GameHiddenHearts />

      {/* 1. Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-warm-cream select-none"
          >
            <div className="relative flex items-center justify-center w-24 h-24">
              <div className="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-25" />
              <Heart className="w-12 h-12 text-red-500 fill-red-500 animate-heart-pulse" />
            </div>
            <p className="font-handwritten text-2xl text-warm-brown font-semibold mt-4 animate-pulse">
              Loading memories of love...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Cover / Hero Page (Locks scroll until opened) */}
      <AnimatePresence>
        {!isOpen && !isLoading && (
          <LandingHero onOpen={() => setIsOpen(true)} />
        )}
      </AnimatePresence>

      {/* 3. Main Scrolling Content */}
      {isOpen && (
        <main className="relative z-10 w-full flex flex-col animate-fade-in bg-warm-cream">
          <WhenIWasLittle />
          <LoveLetter />
          <MemoryGallery />
          
          {/* Centered Catch the Hearts Arcade Game */}
          <div className="w-full flex justify-center py-6 bg-warm-cream/50">
            <div className="w-full max-w-xl">
              <GameCatchHearts />
            </div>
          </div>
          
          <ScratchCard />
          <ReasonsWeLoveYou />
          <CounterDays />
          <MemoryJar />
          <SecretStarTrigger />
          <FinalSunset />
          
          {/* Emotional Climax */}
          <EndFadeBlack />
        </main>
      )}
    </>
  );
}
