"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Target, Code, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const HIGHLIGHT_ICONS = [Sparkles, Code, User, Target];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
            Engineering Quality &amp;{" "}
            <span className="text-[#E50914]">Full-Stack Craft</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {para}
                </p>
              ))}

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-5 text-sm">
                <div className="flex items-center gap-2 text-[var(--text-primary)]">
                  <GraduationCap className="h-4 w-4 text-[#E50914]" />
                  <span>B.Tech CSE (2020 – 2025) • CGPA 7.79</span>
                </div>
                <span className="text-[var(--text-muted)]">|</span>
                <span className="text-[var(--text-secondary)]">
                  Annamacharya Institute of Technology and Science, Kadapa
                </span>
              </div>
            </div>

            {/* Animated Statistics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PROFILE.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-hover rounded-2xl p-4 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                    {stat.value}
                    <span className="text-[#E50914]">{stat.suffix}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Structured Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {PROFILE.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E50914]/15 border border-[#E50914]/30 text-[#E50914]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
