"use client";

import { motion } from "framer-motion";
import { HiddenHeart } from "./GameHiddenHearts";

export default function LoveLetter() {
  return (
    <section className="relative py-24 px-6 bg-warm-cream flex justify-center items-center overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-20 left-12 text-warm-brown/5 text-4xl select-none font-handwritten rotate-12">
        ❤️
      </div>
      <div className="absolute bottom-20 right-16 text-warm-brown/5 text-4xl select-none font-handwritten -rotate-12">
        ⭐
      </div>
      <HiddenHeart id="heart-letter" className="top-24 left-16" />

      <div className="max-w-2xl w-full">
        {/* Handwritten Styled Card */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative bg-[#FFFFFC] p-8 md:p-12 rounded-3xl shadow-xl border border-warm-brown/10 shadow-warm-brown/5 overflow-hidden"
        >
          {/* Lined Notebook Paper Lines background */}
          <div className="absolute inset-y-0 left-8 md:left-12 w-0.5 bg-red-200/50 pointer-events-none" />
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: "linear-gradient(#8B5E3C 1px, transparent 1px)",
              backgroundSize: "100% 2.2rem",
              backgroundPosition: "0 1.2rem"
            }}
          />

          {/* Letter Content */}
          <div className="relative z-10 font-handwritten text-warm-brown/95 text-xl md:text-2xl leading-loose pl-6 md:pl-10 space-y-4">
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-bold mb-6 text-2xl"
            >
              Dear Papa,
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              I don't think I've ever thanked you enough.
            </motion.p>

            <div className="space-y-2 py-4 pl-4 border-l-2 border-warm-brown/10">
              {[
                "For every sacrifice.",
                "For every sleepless night.",
                "For every problem you solved without telling us.",
                "For every smile you wore while hiding your struggles."
              ].map((line, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.2 }}
                  className="italic"
                >
                  — {line}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.5 }}
            >
              You gave us a life full of love.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.7 }}
            >
              No matter how old I grow, I will always be your child.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.9 }}
              className="font-semibold text-warm-brown"
            >
              You are my biggest inspiration.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 2.1 }}
            >
              Thank you for everything.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 2.3 }}
              className="mt-6"
            >
              I love you more than words can ever express.
            </motion.p>

            {/* Signature block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 2.6 }}
              className="text-right mt-12 pr-6 flex flex-col items-end"
            >
              <p className="font-bold text-2xl md:text-3xl text-red-500 animate-heart-pulse">
                Happy Father's Day ❤️
              </p>
              <p className="text-sm uppercase tracking-widest text-warm-brown/50 font-sans mt-2">
                Your loving daughter
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
