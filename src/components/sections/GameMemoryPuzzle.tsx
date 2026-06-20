"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { RefreshCw, Check } from "lucide-react";

interface PuzzlePiece {
  id: number; // Correct position index (0 to 8)
  currentIndex: number; // Current slot index in grid (0 to 8)
  bgX: string;
  bgY: string;
}

export default function GameMemoryPuzzle() {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [selectedPieceIdx, setSelectedPieceIdx] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [moves, setMoves] = useState(0);

  // Initialize and shuffle the puzzle
  const initPuzzle = () => {
    setIsCompleted(false);
    setSelectedPieceIdx(null);
    setMoves(0);

    const initialPieces: PuzzlePiece[] = [];
    const positions = [
      { bgX: "0%", bgY: "0%" },
      { bgX: "50%", bgY: "0%" },
      { bgX: "100%", bgY: "0%" },
      { bgX: "0%", bgY: "50%" },
      { bgX: "50%", bgY: "50%" },
      { bgX: "100%", bgY: "50%" },
      { bgX: "0%", bgY: "100%" },
      { bgX: "50%", bgY: "100%" },
      { bgX: "100%", bgY: "100%" },
    ];

    // Create sorted pieces
    positions.forEach((pos, idx) => {
      initialPieces.push({
        id: idx,
        currentIndex: idx,
        bgX: pos.bgX,
        bgY: pos.bgY,
      });
    });

    // Shuffle current indices using Fisher-Yates
    let shuffledIndices = Array.from({ length: 9 }, (_, i) => i);
    
    // Ensure we get a non-solved shuffle
    let isSolved = true;
    while (isSolved) {
      for (let i = shuffledIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]];
      }
      isSolved = shuffledIndices.every((val, idx) => val === idx);
    }

    // Map shuffled indices back to pieces
    const shuffledPieces = initialPieces.map((piece, idx) => ({
      ...piece,
      currentIndex: shuffledIndices[idx],
    }));

    // Sort pieces by currentIndex so they render in grid order (0 to 8)
    shuffledPieces.sort((a, b) => a.currentIndex - b.currentIndex);
    setPieces(shuffledPieces);
  };

  useEffect(() => {
    initPuzzle();
  }, []);

  const handleTileClick = (clickedIndex: number) => {
    if (isCompleted) return;

    if (selectedPieceIdx === null) {
      setSelectedPieceIdx(clickedIndex);
    } else {
      if (selectedPieceIdx === clickedIndex) {
        // Deselect if clicking the same tile
        setSelectedPieceIdx(null);
        return;
      }

      // Swap the tiles
      setPieces((prevPieces) => {
        const newPieces = [...prevPieces];
        
        // Find indices in our array
        const p1Idx = newPieces.findIndex((p) => p.currentIndex === selectedPieceIdx);
        const p2Idx = newPieces.findIndex((p) => p.currentIndex === clickedIndex);

        // Swap their currentIndexes
        const temp = newPieces[p1Idx].currentIndex;
        newPieces[p1Idx].currentIndex = newPieces[p2Idx].currentIndex;
        newPieces[p2Idx].currentIndex = temp;

        // Re-sort to maintain rendering grid order (0 to 8)
        newPieces.sort((a, b) => a.currentIndex - b.currentIndex);
        return newPieces;
      });

      setMoves((m) => m + 1);
      setSelectedPieceIdx(null);
    }
  };

  // Check solve state after every layout sort
  useEffect(() => {
    if (pieces.length === 0) return;
    
    const solved = pieces.every((p) => p.id === p.currentIndex);
    if (solved && moves > 0 && !isCompleted) {
      setIsCompleted(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [pieces, moves, isCompleted]);

  return (
    <section className="relative py-20 px-6 bg-warm-cream select-none overflow-hidden flex flex-col items-center">
      <div className="max-w-xl w-full text-center mb-8">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-2">
          Mini-Game 2: Memory Puzzle
        </h2>
        <p className="text-sm md:text-base font-handwritten text-warm-brown/70 text-xl">
          "Reassemble our family photo on the mountain. Click two tiles to swap them."
        </p>
      </div>

      <div className="max-w-md w-full bg-white rounded-3xl p-6 shadow-xl border border-warm-brown/10 flex flex-col items-center">
        {/* Game Stats */}
        <div className="flex justify-between w-full mb-6 font-sans font-bold text-warm-brown text-sm">
          <div className="bg-buttery/20 px-4 py-1.5 rounded-full border border-warm-brown/5">
            Moves: <span className="font-extrabold">{moves}</span>
          </div>
          <button
            onClick={initPuzzle}
            className="flex items-center gap-1.5 bg-buttery/20 hover:bg-buttery/40 px-4 py-1.5 rounded-full border border-warm-brown/5 cursor-pointer active:scale-95 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Puzzle
          </button>
        </div>

        {/* Puzzle Board Grid */}
        <div className="relative w-full aspect-square max-w-[320px] bg-gray-100 rounded-xl p-1.5 shadow-inner border border-warm-brown/10">
          <div className="grid grid-cols-3 grid-rows-3 gap-1.5 w-full h-full">
            {pieces.map((piece) => {
              const isSelected = selectedPieceIdx === piece.currentIndex;
              return (
                <button
                  key={piece.id}
                  onClick={() => handleTileClick(piece.currentIndex)}
                  style={{
                    backgroundImage: 'url("/images/papa_mountain.jpg")',
                    backgroundPosition: `${piece.bgX} ${piece.bgY}`,
                    backgroundSize: "300% 300%",
                  }}
                  className={`w-full h-full rounded-md transition-all duration-300 relative focus:outline-none cursor-pointer ${
                    isSelected
                      ? "ring-4 ring-red-400 ring-offset-2 scale-95 z-10"
                      : "border border-white/50 hover:opacity-90 active:scale-98"
                  }`}
                />
              );
            })}
          </div>

          {/* Solution Completed Overlay */}
          {isCompleted && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-xs rounded-xl flex flex-col items-center justify-center p-6 text-center animate-fade-in z-20">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold font-sans text-warm-brown mb-1">
                You complete our family ❤️
              </h3>
              <p className="text-xs text-warm-brown/60 mb-4">
                Completed in <span className="font-bold">{moves}</span> swaps!
              </p>
              <button
                onClick={initPuzzle}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-warm-brown text-white font-medium rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Play Again
              </button>
            </div>
          )}
        </div>

        {/* Small thumbnail preview */}
        <div className="mt-6 flex flex-col items-center">
          <p className="text-xs text-warm-brown/40 font-sans tracking-wide mb-2 uppercase">
            Original Photo
          </p>
          <div
            style={{
              backgroundImage: 'url("/images/papa_mountain.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="w-16 h-16 rounded-md shadow-sm border border-warm-brown/10 filter brightness-95"
            title="Reference Image"
          />
        </div>
      </div>
    </section>
  );
}
