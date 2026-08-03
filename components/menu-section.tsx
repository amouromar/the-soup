"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_ITEMS, MenuItem } from "@/lib/data";
import {
  Wine,
  Sparkles,
  Clock,
  Check,
  ChevronRight,
  X,
  Heart,
} from "lucide-react";

type Category = "all" | "broths" | "plates" | "breads" | "digestifs";
type DietaryFilter = "all" | "gf" | "df" | "veg" | "specialty";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [activeDietary, setActiveDietary] = useState<DietaryFilter>("all");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const categories: { key: Category; label: string; subtitle: string }[] = [
    {
      key: "all",
      label: "All Offerings",
      subtitle: "The complete Greene Street experience",
    },
    {
      key: "broths",
      label: "Signature Broths",
      subtitle: "4–6 hour clarified consommés",
    },
    {
      key: "plates",
      label: "Small Plates",
      subtitle: "Accompanying Hudson Valley cuts",
    },
    {
      key: "breads",
      label: "Bread & Butter",
      subtitle: "48-hour sourdough & glaze",
    },
    {
      key: "digestifs",
      label: "Digestifs & Teas",
      subtitle: "Post-broth restorative herbal tea",
    },
  ];

  const dietaryFilters: { key: DietaryFilter; label: string }[] = [
    { key: "all", label: "All Diets" },
    { key: "gf", label: "Gluten-Free" },
    { key: "df", label: "Dairy-Free" },
    { key: "veg", label: "Plant-Based / Veg" },
    { key: "specialty", label: "House Specialty" },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "all" ? true : item.category === activeCategory;
    const matchesDietary =
      activeDietary === "all"
        ? true
        : item.dietary.includes(
            activeDietary as "gf" | "df" | "veg" | "specialty",
          );
    return matchesCategory && matchesDietary;
  });

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 bg-cast-iron border-b border-copper/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-bone font-light mt-3 mb-4">
            Signature Menu
          </h2>
          <p className="font-sans text-sm sm:text-base text-bone/70 font-light leading-relaxed opacity-80">
            Every broth is made daily in limited quantity. Once the
            evening&apos;s batch of Greene Street Consommé is poured, it cannot
            be replenished until the following afternoon.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 sm:px-5 py-2.5 rounded-sm font-serif text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-copper text-cast-iron border-copper font-semibold shadow-lg"
                    : "bg-cast-iron border-bone/20 text-bone/70 hover:border-copper hover:text-bone"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dietary Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          <span className="text-xs font-sans text-bone/50 mr-2 uppercase">
            FILTER BY:
          </span>
          {dietaryFilters.map((df) => {
            const isActive = activeDietary === df.key;
            return (
              <button
                key={df.key}
                onClick={() => setActiveDietary(df.key)}
                className={`px-3 py-1 rounded-full text-xs font-serif transition-all border ${
                  isActive
                    ? "bg-bone text-cast-iron border-bone font-medium"
                    : "bg-cast-iron/60 border-bone/20 text-bone/60 hover:text-bone"
                }`}
              >
                {df.label}
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedDish(dish)}
                className="group relative bg-cast-iron border border-bone/15 hover:border-copper/70 rounded-sm p-6 sm:p-8 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Simmer hours & Dietary tags */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-copper/15 border border-copper/40 text-copper font-serif text-[11px] tracking-wider">
                      <Clock className="w-3 h-3" />
                      <span>{dish.simmerHours}</span>
                    </span>

                    <div className="flex items-center space-x-1.5">
                      {dish.dietary.map((d) => (
                        <span
                          key={d}
                          className={`text-[10px] font-serif px-2 py-0.5 rounded-full ${
                            d === "specialty"
                              ? "bg-copper text-cast-iron font-semibold"
                              : "bg-bone/10 text-bone/70"
                          }`}
                        >
                          {d === "specialty"
                            ? "NYC SIGNATURE"
                            : d === "gf"
                              ? "GF"
                              : d === "df"
                                ? "DF"
                                : "VEG"}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-baseline justify-between gap-4 mt-2">
                    <h3 className="font-serif text-xl sm:text-2xl text-bone group-hover:text-copper transition-colors font-medium">
                      {dish.name}
                    </h3>
                    <span className="font-serif text-lg sm:text-xl text-copper shrink-0 font-medium">
                      {dish.price}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-bone/75 font-light leading-relaxed mt-3 opacity-80">
                    {dish.description}
                  </p>

                  {/* Tasting Notes */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {dish.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="text-[12px] bg-cast-iron/80 border border-bone/15 text-bone/80 px-2.5 py-0.5 rounded-sm"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Wine/Tea Pairing Preview + Inspect arrow */}
                <div className="mt-6 pt-4 border-t border-bone/10 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center space-x-2 text-bone/60 group-hover:text-bone/80 transition-colors line-clamp-1">
                    <Wine className="w-3.5 h-3.5 text-copper shrink-0" />
                    <span className="italic">{dish.pairing}</span>
                  </div>
                  <span className="text-copper font-sans flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>VIEW</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 border border-bone/15 rounded-sm">
            <p className="font-serif text-xl text-bone/70">
              No dishes match the selected dietary filter.
            </p>
            <button
              onClick={() => setActiveDietary("all")}
              className="mt-4 px-5 py-2 bg-copper text-cast-iron text-xs font-mono uppercase tracking-wider rounded-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Interactive Dish Inspector Modal (PRD requirement for deep-dive) */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDish(null)}
              className="absolute inset-0 bg-cast-iron/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-2xl bg-cast-iron border border-copper/60 rounded-sm p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-6 right-6 text-bone/60 hover:text-copper transition-colors p-1"
                aria-label="Close inspector"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col items-center space-x-2 font-serif text-copper uppercase tracking-wider mb-12">
                <span className="text-xs opacity-50">
                  SIMMER: {selectedDish.simmerHours}
                </span>
                <span className="text-sm opacity-50">
                  ORIGIN: {selectedDish.origin}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 mt-1 mb-4">
                <h3 className="font-serif text-2xl sm:text-3xl text-bone font-light">
                  {selectedDish.name}
                </h3>
                <span className="font-serif text-2xl text-copper font-medium">
                  {selectedDish.price}
                </span>
              </div>

              <p className="font-sans text-sm sm:text-base text-bone/85 leading-relaxed font-light mb-6 opacity-80">
                {selectedDish.description}
              </p>

              {/* Tasting Notes */}
              <div className="mb-6">
                <span className="text-xs text-bone/60 uppercase tracking-widest block mb-2 opacity-50">
                  TASTING NOTES & MOUTHFEEL
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedDish.tastingNotes.map((n) => (
                    <span
                      key={n}
                      className="text-xs font-serif px-3 py-1 bg-copper/10 border border-copper/40 text-bone rounded-sm opacity-80"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pairing Recommendation */}
              <div className="bg-cast-iron/80 border border-bone/20 p-5 rounded-sm mb-6">
                <div className="flex items-center space-x-2 text-xs font-serif text-copper uppercase tracking-wider mb-2 opacity-50">
                  <Wine className="w-4 h-4" />
                  <span>SOMMELIER & TEA PAIRING</span>
                </div>
                <p className="font-serif text-sm sm:text-base text-bone italic">
                  &ldquo;{selectedDish.pairing}&rdquo;
                </p>
              </div>

              {/* Footer buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-bone/15">
                <span className="text-xs font-serif text-bone/60 opacity-40">
                  SERVED DAILY AT 482 GREENE STREET
                </span>
                <button
                  onClick={() => setSelectedDish(null)}
                  className="px-5 py-2.5 bg-copper text-cast-iron text-xs font-sans font-semibold uppercase tracking-wider rounded-sm hover:bg-bone transition-colors"
                >
                  Return to Menu
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
