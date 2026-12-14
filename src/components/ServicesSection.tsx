"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Bug, Terminal, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Bug,
  Terminal,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
            What I Deliver
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
            Core <span className="text-[#E50914]">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover relative overflow-hidden rounded-2xl p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#E50914]/10 blur-2xl"
                />

                <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {service.tagline}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E50914]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
