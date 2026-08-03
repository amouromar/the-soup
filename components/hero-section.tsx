"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowDown, Clock, Award, Calendar } from "lucide-react";

interface HeroSectionProps {
  onOpenReservation: () => void;
}

/**
 * RESPONSIVE STRATEGY
 * --------------------
 * Every place that used to jump between hardcoded values at fixed
 * breakpoints (w-96 -> sm:w-72 -> md:w-64, text-6xl -> sm:text-8xl -> md:text-9xl,
 * etc.) now uses CSS `clamp(min, preferred, max)` with a viewport-relative
 * "preferred" value instead. That means the browser calculates the exact
 * size for the current screen on a continuous curve — no snapping, no gaps
 * between breakpoints, and no separate mobile-only overrides to maintain.
 *
 * clamp(MIN, PREFERRED_vw, MAX)
 *   - MIN: smallest it's allowed to shrink to (protects tiny phones)
 *   - PREFERRED: a vw-based value that scales with the viewport
 *   - MAX: largest it's allowed to grow to (protects ultra-wide desktops)
 *
 * Also swapped `min-h-screen` (100vh) for `min-h-[100dvh]`, since 100vh
 * doesn't account for mobile browser chrome (the address bar) and causes
 * the hero to overflow/clip on phones.
 */
export default function HeroSection({ onOpenReservation }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between bg-[size:90px_90px] bg-[position:0_0,135px_135px] bg-[linear-gradient(45deg,rgba(107,114,128,0.04)_25%,transparent_25%,transparent_75%,rgba(107,114,128,0.04)_75%,rgba(107,114,128,0.04)),linear-gradient(135deg,rgba(107,114,128,0.04)_25%,#ffffff_25%,#ffffff_25%,rgba(107,114,128,0.04)_15%,rgba(107,114,128,0.04))] pt-[clamp(5rem,14vw,7rem)] pb-[clamp(2.5rem,6vw,4rem)] overflow-hidden bg-cast-iron border-b border-copper/20"
    >
      {/* Background steam atmospheric SVG ribbons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-40">
        {/* Steam Ribbon 1 */}
        <svg
          className="absolute -top-10 left-1/4 w-[clamp(14rem,38vw,24rem)] h-[clamp(14rem,38vw,24rem)] animate-steam [animation-delay:0s] text-copper/20"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50 350 C 80 280, 180 240, 160 160 C 140 80, 220 50, 250 10"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            filter="blur(8px)"
          />
        </svg>
        {/* Steam Ribbon 2 */}
        <svg
          className="absolute top-1/3 right-1/4 w-[clamp(16rem,44vw,30rem)] h-[clamp(16rem,44vw,30rem)] animate-steam [animation-delay:2s] text-bone/15"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 380 C 140 300, 80 200, 190 130 C 280 70, 260 20, 290 0"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            filter="blur(12px)"
          />
        </svg>
        {/* Steam Ribbon 3 */}
        <svg
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[clamp(18rem,52vw,36rem)] h-[clamp(18rem,52vw,36rem)] animate-steam [animation-delay:4s] text-copper/25"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M250 480 C 210 380, 310 280, 260 180 C 220 90, 290 30, 310 0"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            filter="blur(14px)"
          />
        </svg>

        {/* Radial warm copper glow in center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(20rem,64vw,37.5rem)] h-[clamp(20rem,64vw,37.5rem)] bg-copper/10 rounded-full blur-[clamp(70px,12vw,140px)]" />
      </div>

      {/* Main editorial Hero content */}
      <div className="relative z-10 max-w-6xl mx-auto px-[clamp(1rem,4vw,2rem)] flex-1 flex flex-col justify-center items-center text-center my-auto">
        {/* Top editorial eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 px-[clamp(0.75rem,2vw,0.875rem)] py-[clamp(0.25rem,1vw,0.375rem)] rounded-full bg-copper/5 text-copper text-xs font-serif tracking-widest mb-[clamp(1.5rem,4vw,2rem)]"
        >
          <div className="flex flex-col items-center gap-2 text-left leading-tight">
            <span className="text-xs opacity-30 font-serif tracking-[0.35em]">
              482 Greene Sreet
            </span>
            <span className="text-xs opacity-30 font-serif tracking-[0.35em] mt-1">
              SOHO, NYC
            </span>
            <span className="text-[10px] opacity-40 font-serif tracking-[0.35em] mt-1 uppercase">
              est. 2025
            </span>
          </div>
        </motion.div>

        {/* Primary logo display typography with steam animation interaction */}
        <div className="relative mb-[clamp(1.5rem,4vw,2rem)] group cursor-default">
          {/* Animated Steam Rising Through the Logo */}
          <div className="absolute -top-[clamp(2rem,5vw,3rem)] left-1/2 -translate-x-1/2 w-[clamp(14rem,55vw,18rem)] h-[clamp(4rem,10vw,6rem)] pointer-events-none flex justify-center gap-[clamp(0.75rem,3vw,1.5rem)] opacity-75">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="w-[clamp(0.25rem,0.6vw,0.375rem)] rounded-full bg-gradient-to-t from-copper/60 via-bone/30 to-transparent blur-[2px]"
                animate={{
                  y: [20, -35, -55],
                  opacity: [0, 0.8, 0],
                  scaleX: [0.8, 1.4, 0.8],
                }}
                transition={{
                  duration: 4 + i * 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.9,
                }}
                style={{
                  height: `clamp(${28 + i * 10}px, ${7 + i * 1.5}vw, ${50 + i * 15}px)`,
                }}
              />
            ))}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            className="font-serif text-[clamp(3rem,13vw,8rem)] font-light tracking-tight text-bone relative z-10 my-[clamp(1.5rem,4vw,2.5rem)]"
          >
            THE SOUP
          </motion.h1>
        </div>

        {/* Core PRD Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="max-w-2xl mx-auto mb-[clamp(2rem,5vw,2.5rem)]"
        >
          <p className="font-serif text-[clamp(0.8rem,2vw,1rem)] opacity-60 text-bone/70 mt-[clamp(0.75rem,2vw,1rem)] leading-relaxed font-light">
            The finest things rarely require more.
          </p>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="flex flex-row items-center justify-center gap-[clamp(0.75rem,3vw,1.5rem)] w-full max-w-md px-2"
        >
          <button
            onClick={onOpenReservation}
            className="w-1/2 sm:w-auto px-[clamp(1rem,4vw,2rem)] py-[clamp(0.75rem,2.5vw,1rem)] bg-copper text-cast-iron hover:bg-bone font-sans font-semibold text-[clamp(0.7rem,2vw,0.875rem)] tracking-widest uppercase transition-all duration-300 rounded-full shadow-xl hover:shadow-copper/20 flex items-center justify-center space-x-2 group"
          >
            <Calendar className="w-[clamp(0.75rem,2vw,0.875rem)] h-[clamp(0.75rem,2vw,0.875rem)] transition-transform group-hover:scale-110" />
            <span className="inline">RESERVE</span>
          </button>

          <a
            href="#timeline"
            className="w-1/2 sm:w-auto px-[clamp(1rem,4vw,2rem)] py-[clamp(0.75rem,2.5vw,1rem)] border border-bone/30 hover:border-copper text-bone hover:text-copper font-sans font-medium text-[clamp(0.7rem,2vw,0.875rem)] tracking-widest uppercase transition-all duration-300 rounded-full flex items-center justify-center space-x-2 group"
          >
            <span>EXPLORE</span>
            <ArrowDown className="w-[clamp(0.85rem,2.2vw,1rem)] h-[clamp(0.85rem,2.2vw,1rem)] group-hover:translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Critic review snippet */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-0 flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-[clamp(0.375rem,1.2vw,0.75rem)] text-[clamp(0.65rem,1.6vw,0.75rem)] text-bone/60 font-serif max-w-full px-[clamp(1rem,4vw,2rem)]"
        >
          {/* 1. Icon (Top on mobile) */}
          <Award className="w-4 h-4 text-copper shrink-0 opacity-30" />

          {/* 2. Comment (Middle on mobile) */}
          <span className="italic opacity-30 leading-snug">
            &ldquo;One of the most memorable bowls in Manhattan.&rdquo;
          </span>

          {/* Hidden inline separator only on medium+ screens */}
          <span className="hidden md:inline opacity-30">—</span>

          {/* 3. Source (Bottom on mobile) */}
          <strong className="text-bone font-semibold not-italic opacity-30">
            Michelin Guide NYC
          </strong>
        </motion.div>
      </div>

      {/* Bowl-rim subtle curved divider transition (PRD interaction requirement) */}
      <div className="absolute bottom-0 left-0 right-0 h-[clamp(2.5rem,6vw,3rem)] pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-full text-cast-iron fill-current"
          preserveAspectRatio="none"
        >
          {/* Ceramic bowl rim curvature */}
          <path
            d="M0,60 L1440,60 L1440,30 C1080,60 360,60 0,30 Z"
            fill="currentColor"
          />
          <path
            d="M0,32 C360,58 1080,58 1440,32"
            stroke="#C6932F"
            strokeWidth="1"
            strokeOpacity="0.4"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
}
