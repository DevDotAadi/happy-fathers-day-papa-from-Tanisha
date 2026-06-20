"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { HiddenHeart } from "./GameHiddenHearts";

interface PolaroidItem {
  id: number;
  src: string;
  caption: string;
  rotation: number;
}

const polaroids: PolaroidItem[] = [
  {
    id: 1,
    src: "/images/papa_smiling_back.jpg",
    caption: "You carried me before I could walk.",
    rotation: -3,
  },
  {
    id: 2,
    src: "/images/papa_statue_liberty.jpg",
    caption: "You protected me before I knew danger.",
    rotation: 2,
  },
  {
    id: 3,
    src: "/images/papa_fb_2012.jpg",
    caption: "You smiled even when life wasn't easy.",
    rotation: -2,
  },
  {
    id: 4,
    src: "/images/papa_lake.jpg",
    caption: "You were always there.",
    rotation: 3,
  },
];

export default function WhenIWasLittle() {
  const [selectedItem, setSelectedItem] = useState<PolaroidItem | null>(null);

  return (
    <section className="relative py-24 px-6 md:px-12 bg-warm-cream overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-12 left-10 text-warm-brown/5 text-4xl select-none font-handwritten">
        ☁️
      </div>
      <div className="absolute bottom-12 right-12 text-warm-brown/5 text-4xl select-none font-handwritten">
        ✈️
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
            [ LEVEL 1: MEMORIES ]
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-4 tracking-tight"
          >
            When I was little...
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-warm-brown mx-auto"
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>

        {/* Polaroids Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {polaroids.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: p.id * 0.15 }}
            >
              <motion.div
                onClick={() => setSelectedItem(p)}
                style={{ rotate: p.rotation }}
                whileHover={{
                  rotate: 0,
                  scale: 1.04,
                  y: -8,
                }}
                className="bg-white p-4 pb-8 rounded-lg border-3 border-warm-brown shadow-[6px_6px_0px_0px_rgba(139,94,60,1)] hover:shadow-[10px_10px_0px_0px_rgba(139,94,60,1)] cursor-pointer transition-all duration-300"
              >
                {/* Polaroid Photo Frame */}
                <div className="relative aspect-[3/4] w-full bg-gray-50 overflow-hidden rounded border-2 border-warm-brown">
                  <Image
                    src={p.src}
                    alt={p.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover"
                    priority={p.id <= 2}
                  />
                </div>
                {/* Polaroid Text Area */}
                <div className="mt-4 text-center">
                  <p className="font-handwritten text-lg md:text-xl text-warm-brown font-semibold leading-snug">
                    {p.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Polaroid Detail Modal (Lightbox) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs cursor-zoom-out select-none"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-5 pb-10 rounded-xl border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] max-w-lg w-full cursor-default"
            >
              {/* Close Button */}
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-1 border-2 border-warm-brown hover:bg-buttery rounded-lg text-warm-brown transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Expanded Image */}
              <div className="relative aspect-[3/4] w-full bg-gray-50 overflow-hidden rounded border-2 border-warm-brown">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                />
              </div>

              {/* Caption */}
              <div className="mt-6 text-center">
                <h3 className="font-handwritten text-2xl md:text-3xl text-warm-brown font-bold px-4 leading-normal">
                  "{selectedItem.caption}"
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <HiddenHeart id="heart-little" className="bottom-4 left-4" />
    </section>
  );
}
