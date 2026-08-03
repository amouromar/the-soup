"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Droplets, Sparkles, ShieldCheck } from "lucide-react";

const BROTH_PHASES = [
  {
    step: "01",
    title: "The Raw Infusion",
    time: "HOURS 00 – 02",
    clarity: 48,
    temp: "18°C → 85°C",
    colorHex: "#5C3D28",
    colorName: "Roasted Umber",
    description:
      "We begin with Hudson Valley beef marrow bones and pasture-raised hen carcasses roasted on cast iron until mahogany caramelization occurs. Submerged in cold Catskills artesian spring water, the gentle heat rise prevents fats from emulsifying into cloudiness.",
    quote:
      "Never boil. A rolling boil creates an emulsion; patience creates a mirror.",
  },
  {
    step: "02",
    title: "The Velvet Clarification",
    time: "HOURS 03 – 04",
    clarity: 89,
    temp: "92°C SIMMER",
    colorHex: "#8B5A2B",
    colorName: "Chestnut Amber",
    description:
      "Every fifteen minutes, our kitchen team skims the rim with ultra-fine silk mesh screens. We remove coagulated impurities by hand while introducing Hokkaido Hidaka kombu and wild Catskill forest mushrooms.",
    quote:
      "Clarity cannot be automated. An experienced hand with a skimmer is our only technology.",
  },
  {
    step: "03",
    title: "The Golden Essence",
    time: "HOURS 05 – 06",
    clarity: 100,
    temp: "84°C FINISH",
    colorHex: "#C6932F",
    colorName: "Greene Street Gold",
    description:
      "At precisely 360 minutes, the consommé is strained through triple-layered unbleached linen. Seasoned drop-by-drop with 3-year barrel-aged shoyu and Maldon sea salt flake. Luminous, velvet-bodied, and weightless.",
    quote:
      "Six hours to make. Six minutes to disappear. Serve at exactly 84°C.",
  },
];

export default function StorySection() {
  const [activePhase, setActivePhase] = useState(2); // default to Golden Essence
  const current = BROTH_PHASES[activePhase];

  return (
    <section
      id="story"
      className="relative py-24 sm:py-32 bg-cast-iron border-b border-copper/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Title & Subtitle */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-bone mt-3 mb-6">
            Luxury is Patient
          </h2>
          <p className="font-sans text-base opacity-80 sm:text-lg text-bone/75 font-light leading-relaxed">
            In a city obsessed with speed and instant gratification, we chose
            the opposite direction. At 482 Greene Street, our kitchen makes
            exactly one thing: an editorial, unhurried bone broth that requires
            six uninterrupted hours of human attention.
          </p>
        </div>

        {/* Interactive Broth Phase Comparator (PRD Editorial Interaction) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-cast-iron/80 border border-copper/30 rounded-sm p-6 sm:p-10 shadow-2xl">
          {/* Left Column: Interactive Phase Selector Tabs */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-serif tracking-widest text-bone/60 uppercase">
                INTERACTIVE COOKING
              </span>
            </div>

            {BROTH_PHASES.map((phase, index) => {
              const isActive = index === activePhase;
              return (
                <button
                  key={phase.step}
                  onClick={() => setActivePhase(index)}
                  className={`w-full text-left p-5 rounded-sm transition-all duration-300 border ${
                    isActive
                      ? "bg-copper/10 border-copper shadow-md"
                      : "bg-cast-iron/50 border-bone/15 hover:border-copper/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xs text-copper">
                      {phase.time}
                    </span>
                    <span
                      className="text-xs font-mono px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${phase.colorHex}30`,
                        color: phase.colorHex,
                        border: `1px solid ${phase.colorHex}`,
                      }}
                    >
                      {phase.clarity}% CLARITY
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-bone mt-2 font-medium">
                    {phase.title}
                  </h3>
                  <p className="font-sans text-xs text-bone/60 mt-1 line-clamp-2">
                    {phase.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Visual Broth Simmer Chamber & Clarity Meter */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="relative bg-cast-iron border border-copper/30 rounded-sm p-6 sm:p-8 overflow-hidden"
              >
                {/* Top status bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/10 pb-4 mb-6 text-xs font-mono">
                  <div className="flex items-center space-x-2">
                    <span
                      className="w-3 h-3 rounded-full border border-bone/40"
                      style={{ backgroundColor: current.colorHex }}
                    />
                    <span className="text-bone/80 font-serif uppercase">
                      SWATCH: {current.colorName}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-bone/60 font-serif">
                      TEMP: {current.temp}
                    </span>
                    <span className="text-copper font-semibold font-serif">
                      CLARITY: {current.clarity}%
                    </span>
                  </div>
                </div>

                {/* Visual ceramic bowl liquid simulation */}
                <div className="relative w-full h-48 sm:h-56 rounded-sm border border-copper/20 overflow-hidden flex items-center justify-center">
                  {/* Fluid background color representing the broth */}
                  <div
                    className="absolute inset-0 transition-all duration-700"
                    style={{
                      background: `radial-gradient(circle at 50% 60%, ${current.colorHex}, #1B140F 85%)`,
                      opacity: current.clarity / 100,
                    }}
                  />

                  {/* Rising steam lines */}
                  <div className="absolute inset-0 flex justify-around items-end pb-4 pointer-events-none opacity-40">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-1 bg-gradient-to-t from-copper via-bone/40 to-transparent rounded-full animate-steam"
                        style={{
                          height: `${40 + i * 15}px`,
                          animationDelay: `${i * 0.7}s`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Central glass clarity circle */}
                  <div className="relative z-10 text-center px-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full border border-copper/50 bg-cast-iron/40 backdrop-blur-sm flex items-center justify-center mb-3 shadow-xl">
                      <span className="font-serif text-2xl sm:text-3xl text-bone font-light">
                        {current.step}
                      </span>
                    </div>
                    <p className="font-serif text-lg sm:text-xl text-bone italic">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Full editorial description */}
                <div className="mt-6">
                  <h4 className="font-serif text-lg text-copper mb-2">
                    {current.title} • {current.time}
                  </h4>
                  <p className="font-sans text-sm text-bone/80 leading-relaxed font-light">
                    {current.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4 Pillars of Greene Street Philosophy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          <div className="p-6 border border-bone/15 rounded-sm bg-cast-iron/40">
            <Flame className="w-5 h-5 text-copper mb-3" />
            <h3 className="font-serif text-lg text-bone mb-1">
              Cast Iron & Fire
            </h3>
            <p className="font-sans text-xs text-bone/70 leading-relaxed">
              We roast marrow bones on heavy cast iron sheets to build deep
              caramelization without bitter char.
            </p>
          </div>

          <div className="p-6 border border-bone/15 rounded-sm bg-cast-iron/40">
            <Droplets className="w-5 h-5 text-copper mb-3" />
            <h3 className="font-serif text-lg text-bone mb-1">
              Catskill Spring Water
            </h3>
            <p className="font-sans text-xs text-bone/70 leading-relaxed">
              Never city tap. We bring unfiltered natural artesian water from
              upstate aquifiers down to SoHo weekly.
            </p>
          </div>

          <div className="p-6 border border-bone/15 rounded-sm bg-cast-iron/40">
            <ShieldCheck className="w-5 h-5 text-copper mb-3" />
            <h3 className="font-serif text-lg text-bone mb-1">
              Zero Additives
            </h3>
            <p className="font-sans text-xs text-bone/70 leading-relaxed">
              No flour, no cornstarch, no bouillon. The velvet body comes
              entirely from collagen extraction over time.
            </p>
          </div>

          <div className="p-6 border border-bone/15 rounded-sm bg-cast-iron/40">
            <Sparkles className="w-5 h-5 text-copper mb-3" />
            <h3 className="font-serif text-lg text-bone mb-1">
              360-Minute Discipline
            </h3>
            <p className="font-sans text-xs text-bone/70 leading-relaxed">
              We never cut an hour. If a batch does not pass our optical
              transparency test at hour six, it is discarded.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
