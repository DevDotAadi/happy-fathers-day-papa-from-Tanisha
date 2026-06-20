"use client";

import { motion } from "framer-motion";

export default function FinalSunset() {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-24 px-6 overflow-hidden select-none bg-gradient-to-b from-warm-cream via-orange-50 to-rose-100">
      
      {/* Slow heartbeat SVG overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.div
          animate={{
            scale: [1, 1.08, 1, 1.05, 1],
            opacity: [0.03, 0.07, 0.03, 0.05, 0.03]
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-96 h-96 text-red-500 fill-current"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <path d="M12,21.35 L10.55,20.03 C5.4,15.36 2,12.28 2,8.5 C2,5.42 4.42,3 7.5,3 C9.24,3 10.91,3.81 12,5.09 C13.09,3.81 14.76,3 16.5,3 C19.58,3 22,5.42 22,8.5 C22,12.28 18.6,15.36 13.45,20.03 L12,21.35 Z" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 text-center max-w-2xl px-4 flex flex-col items-center">
        {/* Heart icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0 }}
          className="text-red-500/20 text-3xl mb-8 animate-heart-pulse"
        >
          ❤️
        </motion.div>

        {/* Sunset emotional quote */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
              }
            }
          }}
          className="space-y-6 font-sans text-warm-brown font-bold text-3xl md:text-5xl leading-tight tracking-tight"
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
            className="text-2xl md:text-3xl text-warm-brown/70 font-medium"
          >
            Dad,
          </motion.p>
          
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
          >
            If I had to choose my father
            <br />
            in every lifetime...
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
            className="text-red-500"
          >
            I would choose you.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            className="flex flex-col items-center gap-2 pt-4 font-handwritten text-4xl md:text-5xl text-warm-brown/90"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
              }}
            >
              Again.
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
              }}
            >
              And again.
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
              }}
            >
              And again.
            </motion.span>
          </motion.div>
        </motion.div>
      </div>

      {/* Dashed line frame border */}
      <div className="absolute inset-6 border border-dashed border-warm-brown/10 rounded-[2.5rem] pointer-events-none" />
    </section>
  );
}
