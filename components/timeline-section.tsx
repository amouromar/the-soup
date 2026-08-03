"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TIMELINE_STEPS, TimelineStep } from "@/lib/data";
import {
  Clock,
  Thermometer,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

export default function TimelineSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [unit, setUnit] = useState<"C" | "F">("C");

  const current: TimelineStep = TIMELINE_STEPS[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev > 0 ? prev - 1 : TIMELINE_STEPS.length - 1,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev < TIMELINE_STEPS.length - 1 ? prev + 1 : 0,
    );
  };

  return (
    <section
      id="timeline"
      className="relative py-24 sm:py-32 bg-cast-iron border-b border-copper/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-bone font-light mt-3">
              The 360-Minute Ritual
            </h2>
            <p className="font-sans text-sm sm:text-base text-bone/70 mt-2 max-w-xl font-light opacity-80">
              Hour by hour, step by step. We invite you to explore the unhurried
              alchemy that takes place in our Greene Street kitchen before
              service begins.
            </p>
          </div>

          {/* Temperature Unit Toggle (°C / °F) */}
          <div className="flex items-center space-x-2 bg-cast-iron rounded-sm shrink-0 opacity-50">
            <button
              onClick={() => setUnit("C")}
              className={`px-3 py-1 font-serif rounded-sm transition-all ${
                unit === "C"
                  ? "bg-copper text-cast-iron font-semibold"
                  : "text-bone/70 hover:text-bone"
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit("F")}
              className={`px-3 py-1 font-serif rounded-sm transition-all ${
                unit === "F"
                  ? "bg-copper text-cast-iron font-semibold"
                  : "text-bone/70 hover:text-bone"
              }`}
            >
              °F
            </button>
          </div>
        </div>

        {/* Interactive Timeline Scrubber Bar */}
        <div className="relative mb-12">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-bone/15 -translate-y-1/2 hidden md:block" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 relative z-10">
            {TIMELINE_STEPS.map((step, index) => {
              const isSelected = index === selectedIndex;
              const isPast = index < selectedIndex;

              return (
                <button
                  key={step.hour}
                  onClick={() => setSelectedIndex(index)}
                  className={`flex flex-col items-start p-4 rounded-sm border transition-all duration-300 text-left ${
                    isSelected
                      ? "bg-copper text-cast-iron border-copper shadow-lg scale-105"
                      : isPast
                        ? "bg-cast-iron/80 border-copper/50 text-bone hover:border-copper"
                        : "bg-cast-iron border-bone/15 text-bone/70 hover:border-bone/40"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="font-serif text-xs font-semibold">
                      HOUR {step.hour}
                    </span>
                    <span
                      className="w-3 h-3 rounded-full border border-current"
                      style={{
                        backgroundColor: step.colorHex,
                      }}
                    />
                  </div>
                  <span
                    className={`font-serif text-sm font-medium line-clamp-1 ${
                      isSelected ? "text-cast-iron" : "text-bone"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span
                    className={`font-sans text-[12px] mt-1 ${
                      isSelected ? "text-cast-iron/80" : "text-copper"
                    }`}
                  >
                    {unit === "C" ? `${step.tempC}°C` : `${step.tempF}°F`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Hour Details Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.hour}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-cast-iron border border-copper/40 rounded-sm p-6 sm:p-10 shadow-2xl"
          >
            {/* Left Column: Visual Color Progression & Temperature */}
            <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-bone/15 pb-8 lg:pb-0 lg:pr-8">
              <div>
                <div className="flex items-center justify-between text-xs font-serif text-bone/60 mb-4">
                  <span>HOUR {current.hour} OF 06:00</span>
                  <span className="text-copper uppercase font-semibold">
                    {current.colorName}
                  </span>
                </div>

                {/* Big typography title */}
                <h3 className="font-serif text-3xl sm:text-4xl text-bone font-light mb-2">
                  {current.title}
                </h3>
                <p className="font-sans text-xs text-copper tracking-wider uppercase">
                  {current.subtitle}
                </p>

                {/* Temperature Card */}
                <div className="mt-8 p-5 rounded-sm bg-cast-iron/60 border border-bone/15 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Thermometer className="w-6 h-6 text-copper" />
                    <div>
                      <div className="text-xs font-sans text-bone/60">
                        TARGET TEMPERATURE
                      </div>
                      <div className="font-sans text-2xl text-bone font-medium">
                        {unit === "C"
                          ? `${current.tempC}°C`
                          : `${current.tempF}°F`}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-serif text-bone/60">
                      SWATCH TONE
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="font-serif text-xs text-bone/80">
                        {current.colorHex}
                      </span>
                      <span
                        className="w-5 h-5 rounded-full border border-bone/40 shadow-sm"
                        style={{ backgroundColor: current.colorHex }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Prev / Next controls */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-bone/10 opacity-40">
                <button
                  onClick={handlePrev}
                  className="flex items-center space-x-1.5 text-xs font-serif text-bone/70 hover:text-copper transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>PREV HOUR</span>
                </button>
                <span className="text-xs font-serif text-bone/40">
                  {selectedIndex + 1} / {TIMELINE_STEPS.length}
                </span>
                <button
                  onClick={handleNext}
                  className="flex items-center space-x-1.5 text-xs font-serif text-bone/70 hover:text-copper transition-colors"
                >
                  <span>NEXT HOUR</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Editorial Description, Ingredients & Chef Note */}
            <div className="lg:col-span-7 flex flex-col justify-between lg:pl-4">
              <div>
                <span className="text-xs font-serif text-copper tracking-widest uppercase block mb-3 opacity-50">
                  THE PROCESS AT HOUR {current.hour}
                </span>
                <p className="font-serif text-lg sm:text-xl text-bone/90 leading-relaxed font-light mb-8">
                  {current.description}
                </p>

                {/* Ingredients / Aromatics introduced at this hour */}
                <div className="mb-8">
                  <span className="text-xs font-serif text-bone/60 uppercase tracking-wider block mb-3">
                    INGREDIENTS & AROMATICS ACTIVE
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {current.ingredients.map((ing) => (
                      <div
                        key={ing}
                        className="flex items-center space-x-2.5 text-xs font-sans text-bone/85 bg-cast-iron/50 border border-bone/10 p-3 rounded-sm"
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: current.colorHex }}
                        />
                        <span>{ing}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chef's Note Box */}
              <div className="bg-copper/5 border-l-2 border-copper p-5 rounded-r-sm opacity-40">
                <div className="text-xs font-serif text-copper uppercase tracking-wider mb-1">
                  CHEF&apos;S NOTE — GREENE ST KITCHEN
                </div>
                <p className="font-serif text-sm sm:text-base text-bone italic leading-relaxed">
                  &ldquo;{current.chefNote}&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
