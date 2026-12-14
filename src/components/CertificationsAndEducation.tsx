"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
            Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
            Professional <span className="text-[#E50914]">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
                    <Award className="h-5 w-5" />
                  </div>
                  {cert.date && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 text-[11px] font-mono text-[var(--text-secondary)]">
                      <Calendar className="h-3 w-3 text-[#E50914]" />
                      {cert.date}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#E50914]">
                  {cert.issuer}
                </p>
              </div>

              <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {cert.focus}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
            Education <span className="text-[#E50914]">Timeline</span>
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#E50914] via-[#E50914]/40 to-transparent"
          />

          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#E50914] bg-[#080808] shadow-[0_0_15px_#E50914]"
              >
                <span className="h-2 w-2 rounded-full bg-[#E50914]" />
              </div>

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E50914]">
                      <GraduationCap className="h-4 w-4" />
                      <span>{edu.duration}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                      {edu.degree}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                      <MapPin className="h-4 w-4 text-[#E50914]" />
                      {edu.institution}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 px-4 py-2 text-center">
                    <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                      CGPA
                    </div>
                    <div className="text-xl font-extrabold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                      {edu.cgpa}
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E50914]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
