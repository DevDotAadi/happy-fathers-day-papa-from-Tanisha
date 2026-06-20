"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import { Award } from "lucide-react";

export default function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  // Set up canvas size and cover color on mount / resize
  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use current bounding dimensions of parent card
    const rect = canvas.parentElement?.getBoundingClientRect();
    const width = rect?.width || 320;
    const height = rect?.height || 200;

    canvas.width = width;
    canvas.height = height;

    // Background color of scratch cover (pastel yellow + noise/dots)
    ctx.fillStyle = "#FDF6C8"; // Pastel yellow
    ctx.fillRect(0, 0, width, height);

    // Draw some dotted detailing or instructions on the card
    ctx.strokeStyle = "#8B5E3C";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Text instructions
    ctx.fillStyle = "#8B5E3C";
    ctx.font = 'bold 16px "Outfit", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SCRATCH HERE FOR A SECRET", width / 2, height / 2 - 10);
    ctx.font = 'italic 12px "Outfit", sans-serif';
    ctx.fillText("Click and drag to rub off", width / 2, height / 2 + 15);
  }, []);

  useEffect(() => {
    setupCanvas();
    window.addEventListener("resize", setupCanvas);
    return () => window.removeEventListener("resize", setupCanvas);
  }, [setupCanvas]);

  // Scratch action
  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Scratch using 'destination-out' to clear pixels
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2); // 20px radius
    ctx.fill();

    // Debounce the percentage calculations slightly
    calculateScratchedPercent();
  };

  const calculateScratchedPercent = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imgData.data;
    let transparentCount = 0;

    // Check alpha values of pixels (fourth element in RGBA sequence)
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) {
        transparentCount++;
      }
    }

    const percent = Math.round((transparentCount / (pixels.length / 4)) * 100);
    setScratchedPercent(percent);

    if (percent >= 50 && !isRevealed) {
      setIsRevealed(true);
      // Trigger confetti on full reveal
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.65 },
      });
    }
  };

  // Event handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsScratching(true);
    scratch(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isScratching) return;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsScratching(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsScratching(true);
    if (e.touches[0]) {
      scratch(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isScratching) return;
    if (e.touches[0]) {
      scratch(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    setIsScratching(false);
  };

  return (
    <section className="relative py-20 px-6 bg-warm-cream/50 select-none overflow-hidden flex flex-col items-center">
      <div className="max-w-xl w-full text-center mb-8">
        <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
          [ DECORATION: THE SECRET TICKET ]
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-2 tracking-tight">
          Papa's Special Scratch Card
        </h2>
        <p className="text-sm md:text-base font-handwritten text-warm-brown/70 text-xl">
          "Scratch the card to uncover a hidden message of love."
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative w-full max-w-sm aspect-[5/3] bg-white rounded-2xl border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] overflow-hidden flex items-center justify-center"
      >
        {/* Hidden Content (Revealed underneath) */}
        <div className="absolute inset-3 rounded-xl bg-buttery/10 border-2 border-dashed border-warm-brown flex flex-col items-center justify-center p-6 text-center select-none z-0">
          <Award className="w-8 h-8 text-red-500 mb-2 animate-bounce" />
          <h3 className="text-[10px] font-mono uppercase tracking-wider text-warm-brown/50 font-bold mb-2">
            WORLD'S BEST FATHER AWARD
          </h3>
          <p className="font-handwritten text-2xl md:text-3xl text-warm-brown font-bold leading-normal">
            "You are the greatest father in the world ❤️"
          </p>
        </div>

        {/* Scratchable Canvas Layer */}
        {!isRevealed && (
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-10"
          />
        )}

        {/* Scratch indicator HUD */}
        {!isRevealed && scratchedPercent > 0 && (
          <div className="absolute bottom-4 right-4 z-20 bg-warm-brown text-white font-mono text-[9px] px-2 py-0.5 rounded shadow-md uppercase font-bold tracking-wider opacity-90">
            SCRATCHED: {scratchedPercent}%
          </div>
        )}
      </div>
    </section>
  );
}
