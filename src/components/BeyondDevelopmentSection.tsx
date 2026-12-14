"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Palette, Compass, Layers, Cpu } from "lucide-react";
import { BEYOND_EXPERIMENTS } from "@/data/portfolio";

const BEYOND_ICONS = [Sparkles, Palette, Compass, Layers, Cpu];

export function BeyondDevelopmentSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="beyond"
      className="relative overflow-hidden py-24 sm:py-28 border-y border-[var(--border-subtle)] bg-gradient-to-b from-[#080808] via-[#120709] to-[#080808] text-white"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center space-y-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E50914]/40 bg-[#E50914]/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
            <Sparkles className="h-3.5 w-3.5" />
            Creative Lab
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-[family-name:var(--font-space-grotesk)]">
            Beyond <span className="text-[#E50914]">Development</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-400">
            Where engineering meets curiosity — exploring the intersection of AI, interactive 3D graphics, and modern UI/UX design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {BEYOND_EXPERIMENTS.map((item, idx) => {
            const Icon = BEYOND_ICONS[idx % BEYOND_ICONS.length];
            const isActive = activeIdx === idx;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col items-start rounded-2xl border p-6 text-left transition-all ${
                  isActive
                    ? "border-[#E50914] bg-[#E50914]/15 shadow-[0_0_35px_rgba(229,9,20,0.3)]"
                    : "border-white/10 bg-white/[0.03] hover:border-[#E50914]/50"
                }`}
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? "border-[#E50914] bg-[#E50914] text-white"
                      : "border-white/15 bg-white/5 text-[#E50914]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                  {item.tag}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-white font-[family-name:var(--font-space-grotesk)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
