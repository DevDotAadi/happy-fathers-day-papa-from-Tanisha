"use client";

import { useEffect, useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const activeNodesRef = useRef<{ oscillator: OscillatorNode; gainNode: GainNode }[]>([]);

  // Chord notes mapping (frequencies in Hz)
  const chords = [
    [174.61, 261.63, 349.23, 440.0], // F3, C4, F4, A4 (F Major)
    [130.81, 196.0, 261.63, 329.63],  // C3, G3, C4, E4 (C Major)
    [146.83, 220.0, 293.66, 349.23],  // D3, A3, D4, F4 (D minor / A minor base)
    [164.81, 246.94, 329.63, 392.0],  // E3, B3, E4, G4 (Em / G base)
  ];

  const playNote = (freq: number, startTime: number, duration: number) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Use a triangle wave for soft, flute/keyboard-like timbre
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    // Apply a low-pass filter to remove harsh high-frequencies and make it sound buttery
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, startTime);
    filter.Q.setValueAtTime(1, startTime);

    // Gain Envelope: smooth attack and long emotional decay/release
    gainNode.gain.setValueAtTime(0, startTime);
    // Max volume set to 20% (0.05 absolute amplitude is soft and perfect for background synthesis)
    gainNode.gain.linearRampToValueAtTime(0.04, startTime + 0.5);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Connect node chain
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Play & Stop
    osc.start(startTime);
    osc.stop(startTime + duration);

    // Track active nodes for cleanup
    const nodeItem = { oscillator: osc, gainNode };
    activeNodesRef.current.push(nodeItem);

    setTimeout(() => {
      activeNodesRef.current = activeNodesRef.current.filter((item) => item !== nodeItem);
    }, (duration + 1) * 1000);
  };

  const startSynthesis = () => {
    if (synthIntervalRef.current) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    let chordIndex = 0;
    const runArpeggio = () => {
      const notes = chords[chordIndex];
      const now = audioCtxRef.current!.currentTime;

      // Arpeggiate notes of the chord over time
      notes.forEach((freq, idx) => {
        // Trigger notes with a soft delay for arpeggiated piano look
        playNote(freq, now + idx * 0.6, 5.0);
      });

      chordIndex = (chordIndex + 1) % chords.length;
    };

    // Run first chord immediately, then repeat every 5 seconds
    runArpeggio();
    synthIntervalRef.current = setInterval(runArpeggio, 5000);
    setIsPlaying(true);
  };

  const stopSynthesis = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    // Fade out active nodes immediately
    activeNodesRef.current.forEach(({ gainNode }) => {
      try {
        gainNode.gain.setValueAtTime(gainNode.gain.value, audioCtxRef.current?.currentTime || 0);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, (audioCtxRef.current?.currentTime || 0) + 0.3);
      } catch {
        // Safe bypass
      }
    });
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopSynthesis();
    } else {
      startSynthesis();
    }
  };

  useEffect(() => {
    const handleStartMusic = () => {
      startSynthesis();
    };

    window.addEventListener("play-piano-music", handleStartMusic);

    return () => {
      window.removeEventListener("play-piano-music", handleStartMusic);
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    };
  }, []);

  return (
    <button
      onClick={toggleMusic}
      className="fixed top-6 right-6 z-50 flex items-center justify-center w-12 h-12 bg-white/80 hover:bg-white text-warm-brown rounded-full shadow-lg transition-all duration-300 backdrop-blur-md cursor-pointer border border-warm-brown/10 active:scale-95 select-none"
      title={isPlaying ? "Mute Background Music" : "Play Background Music"}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5 opacity-60" />
      )}
    </button>
  );
}
