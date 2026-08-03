"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Volume2,
  VolumeX,
  MapPin,
  Clock,
  Calendar,
  Sparkles,
} from "lucide-react";

interface HeaderProps {
  onOpenReservation: () => void;
}

export default function Header({ onOpenReservation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Web Audio API gentle simmer sound generator
  const toggleSound = () => {
    if (soundEnabled) {
      if (audioCtxRef.current && audioCtxRef.current.state === "running") {
        audioCtxRef.current.suspend();
      }
      setSoundEnabled(false);
    } else {
      try {
        if (!audioCtxRef.current) {
          const AudioContextClass =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext;
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;

          // Pink/brown noise filter simulating gentle boiling broth
          const bufferSize = 2 * ctx.sampleRate;
          const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const output = noiseBuffer.getChannelData(0);
          let b0 = 0,
            b1 = 0,
            b2 = 0,
            b3 = 0,
            b4 = 0,
            b5 = 0,
            b6 = 0;
          for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.969 * b2 + white * 0.153852;
            b3 = 0.8665 * b3 + white * 0.3104856;
            b4 = 0.55 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.016898;
            output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
            output[i] *= 0.04; // Very quiet gentle simmer
            b6 = white * 0.115926;
          }

          const whiteNoise = ctx.createBufferSource();
          whiteNoise.buffer = noiseBuffer;
          whiteNoise.loop = true;

          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 420;

          const gainNode = ctx.createGain();
          gainNode.gain.value = 0.3;

          whiteNoise.connect(filter);
          filter.connect(gainNode);
          gainNode.connect(ctx.destination);
          whiteNoise.start();
          noiseNodeRef.current = whiteNoise;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        setSoundEnabled(true);
      } catch {
        // Fallback if audio blocked by browser policy
        setSoundEnabled(true);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-cast-iron/95 backdrop-blur-md border-b border-copper/20 py-3 shadow-xl"
          : "bg-gradient-to-b from-cast-iron/90 via-cast-iron/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* NYC Location & Ticker (Left) */}
          <div className="flex items-center space-x-4">
            <a
              href="#hero"
              className="flex items-center space-x-2.5 group focus:outline-none"
              aria-label="The Soup Home"
            >
              <div className="w-10 h-10 rounded-full bg-copper/15 border border-copper/40 flex items-center justify-center text-copper font-serif font-semibold text-base transition-transform duration-300 group-hover:scale-105">
                S
              </div>
              <span className="font-serif text-2xl tracking-wider font-medium text-nowrap text-bone group-hover:text-copper transition-colors">
                THE SOUP
              </span>
            </a>
          </div>

          {/* Navigation links (Center) */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-sans tracking-widest text-nowrap uppercase text-bone/80">
            <a
              href="#story"
              className="hover:text-copper transition-colors py-1 relative group"
            >
              Philosophy
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-copper transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#timeline"
              className="hover:text-copper transition-colors py-1 relative group"
            >
              6-Hour Ritual
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-copper transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#menu"
              className="hover:text-copper transition-colors py-1 relative group"
            >
              Menu
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-copper transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#anatomy"
              className="hover:text-copper transition-colors py-1 relative group"
            >
              Signature Bowl
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-copper transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#kitchen"
              className="hover:text-copper transition-colors py-1 relative group"
            >
              SoHo Kitchen
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-copper transition-all duration-300 group-hover:w-full" />
            </a>
          </nav>

          {/* Right actions: Audio Simmer toggle + Reserve Table button */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={toggleSound}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full hover:border-copper/60 text-xs font-mono text-bone/70 hover:text-copper transition-all duration-300 group"
              title="Toggle ambient kitchen simmer sound"
              aria-label="Toggle simmer sound"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-copper animate-pulse" />
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-bone/50 group-hover:text-copper" />
                </>
              )}
            </button>

            <button
              onClick={onOpenReservation}
              className="relative inline-flex border border-bone/20 items-center space-x-0 bg-copper text-cast-iron hover:bg-bone font-sans font-semibold text-xs tracking-wider uppercase px-4 sm:px-5 py-2.5 rounded-full shadow-lg transition-all duration-300 group"
            >
              <Calendar className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span className="hidden px-2 md:inline">RESERVE</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
