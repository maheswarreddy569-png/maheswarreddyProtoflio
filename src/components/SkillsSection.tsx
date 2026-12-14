"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Cpu,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Cpu,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
              Technical Arsenal
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
              Skills &amp; <span className="text-[#E50914]">Technologies</span>
            </h2>
          </div>
          <p className="text-xs text-[var(--text-muted)] max-w-xs">
            Visual bars represent relative focus areas across my projects and training, not verified test scores.
          </p>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
              selectedCategory === "all"
                ? "bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[#E50914]/50 hover:text-[var(--text-primary)]"
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === cat.id
                  ? "bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[#E50914]/50 hover:text-[var(--text-primary)]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categorized Skill Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/35 bg-[#E50914]/15 text-[#E50914]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      {category.skills.length} technologies
                    </p>
                  </div>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {category.description}
                </p>

                <div className="space-y-3 mt-auto">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group">
                      <div className="mb-1 flex items-center justify-between text-xs font-medium">
                        <span className="text-[var(--text-primary)] transition-colors group-hover:text-[#E50914]">
                          {skill.name}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.visualLevel}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-[#E50914] to-[#ff5a63]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
