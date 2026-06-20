"use client";

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number; // horizontal start %
  y: number; // vertical start %
  size: number;
  duration: number;
  delay: number;
  type: "heart" | "star" | "butterfly" | "cloud";
}

export default function FloatingParticles() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setMounted(true);
    const types: Particle["type"][] = ["heart", "star", "butterfly", "cloud"];
    
    // Generate only 12 subtle background particles to prevent screen clutter
    const generated: Particle[] = Array.from({ length: 12 }).map((_, i) => {
      const type = types[i % types.length];
      let size = 12;
      let duration = 12;
      
      if (type === "cloud") {
        size = Math.random() * 60 + 50; // Smaller clouds
        duration = Math.random() * 40 + 60; // Very slow drift
      } else if (type === "butterfly") {
        size = Math.random() * 12 + 10;
        duration = Math.random() * 8 + 14;
      } else {
        size = Math.random() * 8 + 6; // very tiny hearts and stars
        duration = Math.random() * 6 + 8;
      }

      return {
        id: i,
        x: Math.random() * 90 + 5,
        y: Math.random() * 85 + 5,
        size,
        duration,
        delay: Math.random() * 5,
        type,
      };
    });

    setParticles(generated);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Self-contained GPU-accelerated animation keyframes */}
      <style jsx global>{`
        @keyframes cssTwinkle {
          0%, 100% { opacity: 0.05; transform: scale(0.8); }
          50% { opacity: 0.25; transform: scale(1.2); }
        }
        @keyframes cssFloatHeart {
          0% { transform: translateY(110vh) translateX(0); opacity: 0; }
          10% { opacity: 0.15; }
          90% { opacity: 0.15; }
          100% { transform: translateY(-10vh) translateX(30px); opacity: 0; }
        }
        @keyframes cssDriftCloud {
          0% { transform: translateX(-150px); }
          100% { transform: translateX(100vw); }
        }
        @keyframes cssDriftButterfly {
          0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.08; }
          50% { transform: translate(30px, -40px) rotate(15deg); opacity: 0.15; }
        }
        
        .anim-star { animation: cssTwinkle ease-in-out infinite; }
        .anim-heart { animation: cssFloatHeart linear infinite; }
        .anim-cloud { animation: cssDriftCloud linear infinite; }
        .anim-butterfly { animation: cssDriftButterfly ease-in-out infinite; }
      `}</style>

      {particles.map((p) => {
        if (p.type === "cloud") {
          return (
            <div
              key={p.id}
              className="absolute text-white/5 anim-cloud"
              style={{
                left: `-100px`,
                top: `${p.y * 0.3}%`, // Keep clouds in the upper sky
                width: p.size,
                height: p.size / 2,
                animationDuration: `${p.duration}s`,
                animationDelay: `-${p.delay * 8}s`,
              }}
            >
              <svg viewBox="0 0 100 50" fill="currentColor" className="w-full h-full">
                <path d="M 20 40 a 20 20 0 0 1 20 -20 a 25 25 0 0 1 45 -5 a 15 15 0 0 1 15 15 a 15 15 0 0 1 -15 15 Z" />
              </svg>
            </div>
          );
        }

        if (p.type === "butterfly") {
          return (
            <div
              key={p.id}
              className="absolute text-warm-brown/8 anim-butterfly"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                animationDuration: `${p.duration}s`,
                animationDelay: `-${p.delay}s`,
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12,10.5 C10.5,7 6,4 4,7 C2,10 6.5,12.5 12,12 C17.5,12.5 22,10 20,7 C18,4 13.5,7 12,10.5 Z M12,13.5 C10.5,17 6,20 4,17 C2,14 6.5,11.5 12,12 C17.5,11.5 22,14 20,17 C18,20 13.5,17 12,13.5 Z" />
              </svg>
            </div>
          );
        }

        if (p.type === "star") {
          return (
            <div
              key={p.id}
              className="absolute text-yellow-500/10 anim-star"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                animationDuration: `${p.duration}s`,
                animationDelay: `-${p.delay}s`,
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12,2 L15.09,8.26 L22,9.27 L17,14.14 L18.18,21.02 L12,17.77 L5.82,21.02 L7,14.14 L2,9.27 L8.91,8.26 Z" />
              </svg>
            </div>
          );
        }

        // Falling/Floating Hearts
        return (
          <div
            key={p.id}
            className="absolute text-red-400/10 anim-heart"
            style={{
              left: `${p.x}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `-${p.delay * 2}s`,
            }}
          >
            ❤️
          </div>
        );
      })}
    </div>
  );
}
