'use client';

import { motion } from 'framer-motion';
import React from 'react';

// Container that staggers its children
const SectionWrapper = ({ 
  children, 
  className 
}: { 
  children: React.ReactNode, 
  className?: string 
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.4 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Item that fades and slides up with a slight 3D rotation (Sohub style)
const FadeItem = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className="overflow-hidden">
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 80, rotateX: -20, transformOrigin: 'bottom' },
          visible: { 
            opacity: 1, 
            y: 0, 
            rotateX: 0,
            transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
          }
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default function StoryText() {
  return (
    <div className="relative z-10 w-full pointer-events-none">
      {/* Section 1: Hero / Intro (0–15% scroll equivalent) */}
      <section className="h-screen flex items-center justify-end px-8 md:px-24 snap-center w-full relative">
        <SectionWrapper className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 flex flex-col items-end max-w-xs text-right mt-16 md:mt-24">
          <FadeItem>
            <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] leading-tight text-white mb-2">
              Sony WH‑1000XM6
            </h1>
          </FadeItem>
          <FadeItem>
            <p className="text-sm md:text-sm text-white/80 font-medium tracking-tight mb-2">
              Silence, perfected.
            </p>
          </FadeItem>
          <FadeItem>
            <p className="text-xs md:text-sm text-white/60 uppercase tracking-[0.1em] font-bold">
              Flagship wireless noise cancellation.
            </p>
          </FadeItem>
        </SectionWrapper>
      </section>

      {/* Section 2: Engineering Reveal (15–40% scroll equivalent) */}
      <section className="h-screen flex items-center justify-start px-8 md:px-24 snap-center">
        <SectionWrapper className="max-w-xl text-left">
          <FadeItem>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[0.9] mb-6 bg-gradient-to-b from-white to-[#00D6FF] bg-clip-text text-transparent pb-2">
              Precision-engineered for silence.
            </h2>
          </FadeItem>
          <FadeItem>
            <div className="space-y-4 text-base md:text-lg font-medium tracking-tight text-white/60">
              <p>
                Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
              </p>
              <p>
                Every component is tuned for balance, power, and comfort—hour after hour.
              </p>
            </div>
          </FadeItem>
        </SectionWrapper>
      </section>

      {/* Section 3: Noise Cancelling & Microphones (40–65% scroll equivalent) */}
      <section className="h-screen flex items-center justify-end px-8 md:px-24 snap-center">
        <SectionWrapper className="max-w-xl text-right flex flex-col items-end">
          <FadeItem>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[0.9] mb-6 bg-gradient-to-b from-white to-[#0050FF] bg-clip-text text-transparent pb-2">
              Adaptive noise cancelling, redefined.
            </h2>
          </FadeItem>
          <FadeItem>
            <div className="space-y-4 text-base md:text-lg font-medium tracking-tight text-white/60 text-right">
              <p>
                Multi-microphone array listens in every direction.
              </p>
              <p>
                Real-time noise analysis adjusts to your environment.
              </p>
              <p>
                Your music stays pure—planes, trains, and crowds fade away.
              </p>
            </div>
          </FadeItem>
        </SectionWrapper>
      </section>

      {/* Section 4: Sound & Upscaling (65–85% scroll equivalent) */}
      <section className="h-screen flex items-center justify-start px-8 md:px-24 snap-center">
        <SectionWrapper className="max-w-xl text-left">
          <FadeItem>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.04em] leading-[0.9] mb-6 text-white">
              Immersive,<br/>lifelike sound.
            </h2>
          </FadeItem>
          <FadeItem>
            <div className="space-y-4 text-base md:text-lg font-medium tracking-tight text-white/60">
              <p>
                High-performance drivers unlock detail, depth, and texture in every track.
              </p>
              <p>
                AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
              </p>
            </div>
          </FadeItem>
        </SectionWrapper>
      </section>

      {/* Section 5: Reassembly & CTA (85–100% scroll equivalent) */}
      <section className="h-screen flex items-center justify-center snap-center">
        <SectionWrapper className="text-center flex flex-col items-center pointer-events-auto">
          <FadeItem>
            <h2 className="text-5xl md:text-6xl font-semibold tracking-[-0.04em] leading-[0.9] mb-6 text-white">
              Hear everything.<br/>Feel nothing else.
            </h2>
          </FadeItem>
          <FadeItem>
            <p className="text-lg md:text-xl text-white/60 font-medium tracking-tight mb-10">
              WH‑1000XM6. Designed for focus, crafted for comfort.
            </p>
          </FadeItem>
          
          <FadeItem>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <button className="px-8 py-4 rounded-full bg-white text-brand-dark font-bold text-base tracking-tight hover:scale-105 hover:bg-[#00D6FF] transition-all duration-300 shadow-[0_0_20px_rgba(0,214,255,0.3)] hover:shadow-[0_0_40px_rgba(0,214,255,0.6)]">
                Experience WH‑1000XM6
              </button>
              <button className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-base tracking-tight hover:bg-white/10 transition-colors duration-300">
                See full specs
              </button>
            </div>
          </FadeItem>
          <FadeItem>
            <p className="mt-8 text-xs text-white/30 tracking-[0.2em] uppercase font-bold">
              Engineered for airports, offices, and everything in between.
            </p>
          </FadeItem>
        </SectionWrapper>
      </section>
    </div>
  );
}
