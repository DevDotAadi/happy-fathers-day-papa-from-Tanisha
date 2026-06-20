"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Play, RefreshCw } from "lucide-react";
import confetti from "canvas-confetti";

interface FallingHeart {
  id: number;
  x: number; // percentage width
  y: number; // current top
  speed: number;
  size: number;
  message: string;
}

const catchMessages = [
  "I Love You Papa",
  "Best Dad",
  "My Hero",
  "My Inspiration",
];

export default function GameCatchHearts() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [floatingTexts, setFloatingTexts] = useState<{ id: number; x: number; y: number; text: string }[]>([]);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastSpawnRef = useRef<number>(0);
  const heartIdRef = useRef<number>(0);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(20);
    setHearts([]);
    setFloatingTexts([]);
    lastSpawnRef.current = Date.now();
  };

  // Handle game timers and loops
  useEffect(() => {
    if (!isPlaying) return;

    // Time countdown
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          setIsPlaying(false);
          // Explode confetti on finish
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Frame update loop
    const updateGame = () => {
      const now = Date.now();

      // Spawn new heart every 700ms
      if (now - lastSpawnRef.current > 700) {
        const randMsg = catchMessages[Math.floor(Math.random() * catchMessages.length)];
        const newHeart: FallingHeart = {
          id: heartIdRef.current++,
          x: Math.random() * 85 + 5,
          y: -10,
          speed: Math.random() * 2 + 1.5,
          size: Math.random() * 20 + 25, // 25px - 45px
          message: randMsg,
        };
        setHearts((prev) => [...prev, newHeart]);
        lastSpawnRef.current = now;
      }

      // Move hearts down
      setHearts((prev) => {
        return prev
          .map((h) => ({ ...h, y: h.y + h.speed }))
          .filter((h) => h.y < 100); // Filter out offscreen hearts
      });

      gameLoopRef.current = requestAnimationFrame(updateGame);
    };

    gameLoopRef.current = requestAnimationFrame(updateGame);

    return () => {
      if (timerInterval) clearInterval(timerInterval);
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [isPlaying]);

  const catchHeart = (id: number, x: number, y: number, text: string) => {
    // Increment score
    setScore((prev) => prev + 1);

    // Add visual popup text
    const textId = Date.now() + Math.random();
    setFloatingTexts((prev) => [...prev, { id: textId, x, y, text }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((t) => t.id !== textId));
    }, 1000);

    // Remove the caught heart
    setHearts((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <section className="relative py-20 px-6 bg-warm-cream/50 select-none overflow-hidden flex flex-col items-center">
      <div className="max-w-xl w-full text-center mb-8">
        <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
          [ MINI GAME: CATCH THE HEARTS ]
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-2 tracking-tight">
          Catch the Hearts
        </h2>
        <p className="text-sm md:text-base font-handwritten text-warm-brown/70 text-xl">
          "Catch the falling hearts to reveal emotional messages for Papa."
        </p>
      </div>

      <div className="max-w-lg w-full bg-white rounded-2xl p-6 border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] flex flex-col items-center">
        {/* Game Stats Panel - Monospace score headers */}
        <div className="flex justify-between w-full mb-4 px-2 font-mono font-bold text-warm-brown text-xs">
          <div className="flex items-center gap-1.5 bg-buttery/20 px-4 py-1.5 rounded-lg border-2 border-warm-brown">
            <span>SCORE:</span>
            <span className="text-red-500 font-extrabold">{score}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-buttery/20 px-4 py-1.5 rounded-lg border-2 border-warm-brown">
            <span>TIME:</span>
            <span className="text-warm-brown font-extrabold">{timeLeft}s</span>
          </div>
        </div>

        {/* Playable Game Window */}
        <div
          ref={gameContainerRef}
          className="relative w-full h-[350px] bg-warm-cream/20 border-3 border-warm-brown rounded-xl overflow-hidden cursor-crosshair shadow-inner"
        >
          {/* Overlay state */}
          {!isPlaying && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-xs z-25 flex flex-col items-center justify-center p-6 text-center">
              {timeLeft === 20 ? (
                <>
                  <div className="w-14 h-14 bg-red-100 border-2 border-warm-brown rounded-lg flex items-center justify-center mb-4">
                    <Heart className="w-7 h-7 text-red-500 fill-red-500 animate-pulse" />
                  </div>
                  <h3 className="text-lg font-bold text-warm-brown font-mono mb-2">CATCH THE HEARTS</h3>
                  <p className="text-xs text-warm-brown/60 max-w-[280px] mb-6 font-medium leading-relaxed">
                    Click or tap the falling hearts before they reach the bottom to gather love messages.
                  </p>
                  <button
                    onClick={startGame}
                    className="flex items-center gap-2 px-6 py-2.5 bg-warm-brown text-white font-mono font-bold rounded-lg border-2 border-warm-brown shadow-[3px_3px_0px_0px_rgba(253,246,200,1)] hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    START GAME
                  </button>
                </>
              ) : (
                <>
                  <div className="text-5xl mb-3">🎉</div>
                  <h3 className="text-lg font-bold text-warm-brown font-mono mb-1">TIME'S UP!</h3>
                  <p className="text-sm text-warm-brown/60 mb-5">
                    Awesome job! You caught <span className="font-bold text-red-500">{score}</span> hearts.
                  </p>
                  <button
                    onClick={startGame}
                    className="flex items-center gap-2 px-6 py-2.5 bg-warm-brown text-white font-mono font-bold rounded-lg border-2 border-warm-brown shadow-[3px_3px_0px_0px_rgba(253,246,200,1)] hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs"
                  >
                    <RefreshCw className="w-4 h-4" />
                    PLAY AGAIN
                  </button>
                </>
              )}
            </div>
          )}

          {/* Falling Hearts */}
          {hearts.map((h) => (
            <button
              key={h.id}
              onClick={() => catchHeart(h.id, h.x, h.y, h.message)}
              style={{
                left: `${h.x}%`,
                top: `${h.y}%`,
                width: h.size,
                height: h.size,
              }}
              className="absolute flex items-center justify-center text-red-500 hover:scale-110 active:scale-90 transition-transform select-none cursor-pointer border-none bg-transparent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-sm">
                <path d="M12,21.35 L10.55,20.03 C5.4,15.36 2,12.28 2,8.5 C2,5.42 4.42,3 7.5,3 C9.24,3 10.91,3.81 12,5.09 C13.09,3.81 14.76,3 16.5,3 C19.58,3 22,5.42 22,8.5 C22,12.28 18.6,15.36 13.45,20.03 L12,21.35 Z" />
              </svg>
            </button>
          ))}

          {/* Caught Floating Text messages */}
          <AnimatePresence>
            {floatingTexts.map((ft) => (
              <motion.div
                key={ft.id}
                initial={{ opacity: 1, scale: 0.8 }}
                animate={{ opacity: 0, y: -45, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ left: `${ft.x}%`, top: `${ft.y}%` }}
                className="absolute font-handwritten text-lg md:text-xl text-warm-brown font-bold whitespace-nowrap bg-white/90 px-3 py-1 rounded-full border-2 border-warm-brown shadow-sm pointer-events-none select-none z-10 -translate-x-1/2 -translate-y-1/2"
              >
                {ft.text} ❤️
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
