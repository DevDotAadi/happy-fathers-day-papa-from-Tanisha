"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function EndFadeBlack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [triggerTypewriter, setTriggerTypewriter] = useState(false);
  const [triggerFinalPhoto, setTriggerFinalPhoto] = useState(false);
  const [typewriterText, setTypewriterText] = useState("");
  
  const fullText = "Everything I am today... is because you never stopped believing in me. Thank you, Papa. ❤️";

  useEffect(() => {
    // Intersection Observer to detect when the user has scrolled into the final climax section
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.4 } // Trigger when 40% of the ending is visible
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Trigger typewriter sequence when section enters viewport
  useEffect(() => {
    if (!inView) return;

    // Start typewriter slightly after fade-to-black begins
    const timer1 = setTimeout(() => {
      setTriggerTypewriter(true);
    }, 600);

    // Fade in final photo after typewriter finishes (approx 4.5s)
    const timer2 = setTimeout(() => {
      setTriggerFinalPhoto(true);
    }, 5200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [inView]);

  // Typewriter typing loop
  useEffect(() => {
    if (!triggerTypewriter) return;

    let index = 0;
    setTypewriterText("");
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTypewriterText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 45); // Typing character speed

    return () => clearInterval(interval);
  }, [triggerTypewriter]);

  return (
    <div
      ref={sectionRef}
      className="relative h-screen w-full select-none overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Background black curtain cover that activates on entry */}
      <motion.div
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.0 }}
        className="absolute inset-0 bg-black z-10"
      />

      {/* Fullscreen Initial Daughter Message (Fades in slightly before solid black transition) */}
      {!triggerTypewriter && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 text-white bg-gradient-to-t from-black/90 via-black/35 to-black/60">
          {/* Main family photo visible during transition */}
          <div className="absolute inset-0 -z-10 opacity-40">
            <Image
              src="/images/papa_lake.jpg"
              alt="Lakeside family photo"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight mb-4 text-pastel-yellow">
            Home isn't a place.
          </h2>
          <h2 className="text-4xl md:text-6xl font-handwritten text-white mb-8 font-bold">
            "Home is wherever you are."
          </h2>
          <p className="text-2xl md:text-3xl font-sans font-bold text-red-400 animate-pulse mb-6">
            I Love You Papa ❤️
          </p>
          <p className="text-xs uppercase tracking-widest text-white/50 font-bold font-sans">
            Made with love by your daughter
          </p>
        </div>
      )}

      {/* Typewriter text on dark background */}
      {triggerTypewriter && !triggerFinalPhoto && (
        <div className="relative z-20 max-w-xl text-center px-6">
          <h3 className="font-handwritten text-2xl md:text-4xl text-neutral-100 leading-relaxed font-semibold h-[120px] md:h-[150px]">
            {typewriterText}
            <span className="inline-block w-1.5 h-6 md:h-8 bg-neutral-100 ml-1 animate-pulse" />
          </h3>
        </div>
      )}

      {/* Final Childhood Photo Zoom Climax */}
      <AnimatePresence>
        {triggerFinalPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 z-30 flex items-center justify-center"
          >
            {/* Fullscreen zoomed childhood photo */}
            <div className="absolute inset-0 z-30 overflow-hidden">
              <Image
                src="/images/papa_smiling_back.jpg"
                alt="Childhood photo with Papa"
                fill
                sizes="100vw"
                className="object-cover animate-kenburns filter brightness-[0.7]"
              />
              {/* Retro arcade border vignettes */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/85" />
            </div>

            {/* Ending Credits Text */}
            <div className="relative z-40 text-center text-white px-6">
              <span className="text-xs font-mono font-bold uppercase text-yellow-400/50 border border-yellow-500/20 px-3 py-1 rounded bg-black/40 inline-block mb-4">
                [ GAME COMPLETED ]
              </span>
              <p className="font-handwritten text-4xl md:text-6xl text-pastel-yellow font-extrabold mb-4 animate-pulse">
                Thank You, Papa ❤️
              </p>
              <p className="text-xs uppercase tracking-widest text-white/40 font-bold font-sans">
                Always and forever your child
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
