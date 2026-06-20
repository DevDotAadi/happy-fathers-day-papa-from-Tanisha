"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { HiddenHeart } from "./GameHiddenHearts";

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
  aspectRatio: string; // for pseudo masonry flow
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/images/papa_mountain.jpg",
    title: "Standing Tall Together",
    description: "Walking hand-in-hand, sharing stories and smiles.",
    aspectRatio: "aspect-[3/4]",
  },
  {
    id: 2,
    src: "/images/papa_fb_2012.jpg",
    title: "A Bright Sunny Smile",
    description: "Papa radiating happiness and joy.",
    aspectRatio: "aspect-[1/1]",
  },
  {
    id: 3,
    src: "/images/papa_statue_liberty.jpg",
    title: "Exploring New Horizons",
    description: "Cherished moments from our travels together.",
    aspectRatio: "aspect-[3/4]",
  },
  {
    id: 4,
    src: "/images/papa_smiling_back.jpg",
    title: "The Ultimate Ride",
    description: "Riding on Papa's shoulders, feeling on top of the world.",
    aspectRatio: "aspect-[3/4]",
  },
  {
    id: 5,
    src: "/images/papa_lake.jpg",
    title: "Quiet Moments of Peace",
    description: "Taking a deep breath, enjoying slow days together.",
    aspectRatio: "aspect-[4/3]",
  },
];

export default function MemoryGallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section className="relative py-24 px-6 bg-warm-cream/50 overflow-hidden select-none">
      {/* Hand-drawn heart background icon */}
      <div className="absolute top-20 right-10 text-warm-brown/5 text-5xl font-handwritten">
        ❤️
      </div>

      <div className="max-w-6xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase text-warm-brown/40 border border-warm-brown/20 px-3 py-1 rounded bg-buttery/10 inline-block mb-3">
            [ LEVEL 2: PHOTO ALBUM ]
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-sans text-warm-brown mb-4 tracking-tight">
            Memory Gallery
          </h2>
          <p className="text-sm md:text-base font-handwritten text-warm-brown/70 max-w-md mx-auto text-xl">
            "A collection of frames that capture the moments we've shared, frozen in time."
          </p>
        </div>

        {/* Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance] box-border w-full">
          {galleryImages.map((img) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: img.id * 0.1 }}
              className="break-inside-avoid mb-6 cursor-pointer"
              onClick={() => setSelectedImage(img)}
            >
              <motion.div
                whileHover={{
                  scale: 1.02,
                }}
                className="relative group bg-white p-3 rounded-xl border-3 border-warm-brown overflow-hidden shadow-[6px_6px_0px_0px_rgba(139,94,60,1)] hover:shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] transition-all duration-300"
              >
                {/* Photo container */}
                <div className={`relative w-full ${img.aspectRatio} bg-gray-50 overflow-hidden rounded-lg border-2 border-warm-brown`}>
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  {/* Overlay icon on hover */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 bg-white border-2 border-warm-brown text-warm-brown rounded-lg flex items-center justify-center shadow-md font-bold"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>

                {/* Meta details */}
                <div className="mt-3 px-1 text-center">
                  <h3 className="text-md font-bold text-warm-brown">{img.title}</h3>
                  <p className="text-xs text-warm-brown/60 mt-1 font-handwritten text-lg leading-none">
                    {img.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Grid Modal Detail Box */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-4 shadow-2xl border-4 border-warm-brown shadow-[8px_8px_0px_0px_rgba(139,94,60,1)] max-w-2xl w-full cursor-default overflow-hidden"
            >
              {/* Header inside modal */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-bold font-sans text-warm-brown">{selectedImage.title}</h3>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-1 border-2 border-warm-brown hover:bg-buttery rounded-lg text-warm-brown transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Modal Image */}
              <div className="relative aspect-[4/3] w-full bg-black/5 rounded-xl overflow-hidden border-2 border-warm-brown">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 800px"
                  className="object-contain"
                />
              </div>

              {/* Descriptive caption */}
              <div className="mt-4 text-center px-4">
                <p className="font-handwritten text-2xl text-warm-brown leading-relaxed font-semibold">
                  "{selectedImage.description}"
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <HiddenHeart id="heart-gallery" className="bottom-8 right-8" />
    </section>
  );
}
