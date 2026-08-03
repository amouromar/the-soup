"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FEATURED_HOTSPOTS, SOURCING_STORIES, Hotspot } from "@/lib/data";
import { Sparkles, Award, MapPin, Compass, Info } from "lucide-react";

export default function FeaturedDishSection() {
  const [activeTab, setActiveTab] = useState<"anatomy" | "sourcing">("anatomy");
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot>(
    FEATURED_HOTSPOTS[0],
  );

  return (
    <section
      id="anatomy"
      className="relative py-24 sm:py-32 bg-cast-iron border-b border-copper/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-bone font-light mt-3">
              The Greene Street Consommé
            </h2>
            <p className="font-sans text-sm sm:text-base text-bone/70 mt-2 max-w-xl font-light opacity-80">
              Our centerpiece. An unhurried study in clarity, aged beef marrow,
              wild Catskill aromatics, and temperature discipline.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-cast-iron rounded-sm shrink-0 opacity-50">
            <button
              onClick={() => setActiveTab("anatomy")}
              className={`px-4 py-2 text-xs font-serif rounded-sm transition-all uppercase tracking-wider ${
                activeTab === "anatomy"
                  ? "bg-copper text-cast-iron font-semibold"
                  : "text-bone/70 hover:text-bone"
              }`}
            >
              Bowl
            </button>
            <button
              onClick={() => setActiveTab("sourcing")}
              className={`px-4 py-2 text-xs font-serif rounded-sm transition-all uppercase tracking-wider ${
                activeTab === "sourcing"
                  ? "bg-copper text-cast-iron font-semibold"
                  : "text-bone/70 hover:text-bone"
              }`}
            >
              New York Sourcing
            </button>
          </div>
        </div>

        {activeTab === "anatomy" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Column: Interactive Ceramic Bowl Graphic with 5 Hotspots */}
            <div className="lg:col-span-7 relative bg-cast-iron/80 border border-copper/30 rounded-sm p-6 sm:p-12 aspect-square max-h-[580px] lg:h-[580px] flex items-center justify-center shadow-2xl">
              {/* Outer bowl ceramic rim */}
              <div className="relative w-full max-w-[420px] aspect-square rounded-full border-4 border-bone/20 bg-gradient-to-br from-cast-iron via-[#241B15] to-[#140F0B] shadow-[inset_0_0_60px_rgba(0,0,0,0.8)] flex items-center justify-center">
                {/* Inner golden broth liquid circle */}
                <div className="w-5/6 h-5/6 rounded-full border border-copper/40 bg-gradient-to-tr from-[#3D2418] via-[#8B5A2B] to-[#C6932F] relative overflow-hidden shadow-[inset_0_0_40px_rgba(27,20,15,0.7)]">
                  {/* Subtle steam shimmer animation inside bowl */}
                  <div className="absolute inset-0 opacity-25 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-bone via-transparent to-transparent animate-pulse" />

                  {/* Hotspots clickable points on bowl */}
                  {FEATURED_HOTSPOTS.map((spot) => {
                    const isSelected = spot.id === selectedHotspot.id;
                    return (
                      <button
                        key={spot.id}
                        onClick={() => setSelectedHotspot(spot)}
                        style={{
                          top: `${spot.y}%`,
                          left: `${spot.x}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full font-serif text-xs transition-all duration-300 shadow-xl ${
                          isSelected
                            ? "bg-bone text-cast-iron scale-125 ring-4 ring-copper/60 font-bold"
                            : "bg-cast-iron/90 text-copper border border-copper/60 hover:scale-110 hover:bg-copper hover:text-cast-iron"
                        }`}
                        title={spot.title}
                      >
                        {spot.number}
                      </button>
                    );
                  })}
                </div>

                {/* Decorative ceramic texture ring */}
                <div className="absolute inset-2 rounded-full border border-bone/5 pointer-events-none" />
              </div>

              <div className="absolute bottom-4 right-4 text-[11px] font-sans text-bone/50 flex items-center space-x-1.5 opacity-40">
                <Info className="w-3.5 h-3.5 text-copper" />
                <span>Click on an ingredient to learn more</span>
              </div>
            </div>

            {/* Right Column: Hotspot Inspector & Flavor Profile */}
            <div className="lg:col-span-5 flex flex-col lg:h-[580px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedHotspot.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-cast-iron border border-copper/50 rounded-sm p-6 sm:p-8 shadow-2xl flex-1 overflow-y-auto min-h-0"
                >
                  <div className="flex items-center justify-between text-xs text-copper mb-4">
                    <span>HOTSPOT LAYER {selectedHotspot.number} OF 05</span>
                    <span className="uppercase tracking-widest">
                      {selectedHotspot.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-bone font-light mb-4">
                    {selectedHotspot.title}
                  </h3>

                  <p className="font-sans text-sm sm:text-base text-bone/80 leading-relaxed font-light mb-8 opacity-80">
                    {selectedHotspot.description}
                  </p>

                  {/* Flavor Profile Bars */}
                  <div className="space-y-3 pt-4 border-t border-bone/15 mb-8">
                    <span className="text-xs text-bone/60 uppercase tracking-widest block mb-4">
                      SENSORY PROFILE (OUT OF 100)
                    </span>

                    {[
                      {
                        label: "Umami & Depth",
                        val: selectedHotspot.profile.umami,
                      },
                      {
                        label: "Optical Clarity",
                        val: selectedHotspot.profile.clarity,
                      },
                      {
                        label: "Aromatic Lift",
                        val: selectedHotspot.profile.aroma,
                      },
                      {
                        label: "Thermal Warmth",
                        val: selectedHotspot.profile.warmth,
                      },
                      {
                        label: "Finish Persistence",
                        val: selectedHotspot.profile.finish,
                      },
                    ].map((metric) => (
                      <div key={metric.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-serif">
                          <span className="text-bone/80">{metric.label}</span>
                          <span className="text-copper">{metric.val}/100</span>
                        </div>
                        <div className="h-1.5 w-full bg-bone/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.val}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-copper to-bone"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chef Tasting Note Quote */}
                  <div className="bg-copper/10 border-l-2 border-copper p-4 rounded-r-sm opacity-40">
                    <p className="font-serif text-xs sm:text-sm text-bone italic">
                      &ldquo;{selectedHotspot.notes}&rdquo;
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Hotspot thumbnail switcher */}
              <div className="grid grid-cols-5 gap-2 mt-4 shrink-0">
                {FEATURED_HOTSPOTS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedHotspot(s)}
                    className={`py-2 text-center rounded-sm text-xs font-serif transition-all border ${
                      s.id === selectedHotspot.id
                        ? "bg-copper text-cast-iron border-copper font-semibold"
                        : "bg-cast-iron border-bone/15 text-bone/60 hover:border-copper"
                    }`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* New York Farm Sourcing Tab */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {SOURCING_STORIES.map((story) => (
              <div
                key={story.title}
                className="bg-cast-iron border border-bone/15 hover:border-copper/60 p-8 rounded-sm shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-copper uppercase mb-3">
                    <span>{story.tag}</span>
                    <span>{story.distance}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-bone font-medium mb-1">
                    {story.title}
                  </h3>
                  <p className="font-sans text-xs text-bone/60 tracking-wider uppercase mb-4">
                    {story.subtitle}
                  </p>
                  <p className="font-sans text-sm text-bone/80 leading-relaxed font-light">
                    {story.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-bone/10 flex items-center space-x-2 text-xs text-bone/50">
                  <MapPin className="w-3.5 h-3.5 text-copper" />
                  <span>NEW YORK STATE LOCAL HARVEST</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
