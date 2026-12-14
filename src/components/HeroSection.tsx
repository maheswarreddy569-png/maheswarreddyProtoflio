"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Download,
  FolderGit2,
  Mail,
  Code2,
  Database,
  ShieldCheck,
  Terminal,
  Globe,
  Cpu,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const Hero3DScene = dynamic(
  () => import("./Hero3DScene").then((mod) => mod.Hero3DScene),
  { ssr: false }
);

const FLOATING_TECH = [
  { label: "Java", icon: Terminal, pos: "-top-4 left-4" },
  { label: "Full Stack Dev", icon: Globe, pos: "top-8 -right-6" },
  { label: "Selenium", icon: ShieldCheck, pos: "bottom-12 -left-8" },
  { label: "SQL", icon: Database, pos: "-bottom-4 right-8" },
  { label: "QA Testing", icon: Cpu, pos: "top-1/2 -right-8" },
  { label: "Testng / Maven", icon: Code2, pos: "top-1/3 -left-8" },
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Smooth typewriter effect
  useEffect(() => {
    const currentRole = PROFILE.typingRoles[roleIndex];
    const speed = isDeleting ? 40 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayedText.length + 1);
        setDisplayedText(next);
        if (next === currentRole) {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        const next = currentRole.slice(0, displayedText.length - 1);
        setDisplayedText(next);
        if (next === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* 3D Interactive Background */}
      <Hero3DScene />

      {/* Radial Red & Dark Vignette Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(229,9,20,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E50914]/40 bg-[#E50914]/10 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#E50914] animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E50914]">
              Available for Opportunities
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-base sm:text-lg font-medium text-[var(--text-secondary)]">
              Hello, I&apos;m
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)] leading-[1.08]">
              MULA{" "}
              <span className="bg-gradient-to-r from-[#E50914] via-[#ff3b46] to-[#E50914] bg-clip-text text-transparent">
                MAHESWAR REDDY
              </span>
            </h1>
          </div>

          {/* Role Titles */}
          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold text-[var(--text-primary)]">
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 backdrop-blur-md">
              QA Automation Engineer
            </span>
            <span className="text-[#E50914]">|</span>
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 backdrop-blur-md">
              Full Stack Web Developer
            </span>
          </div>

          {/* Animated Typing Text */}
          <div className="flex items-center gap-2 text-lg sm:text-2xl font-mono font-semibold text-[var(--text-primary)] min-h-[2.25rem]">
            <span className="text-[#E50914]">&gt;</span>
            <span>{displayedText}</span>
            <span className="inline-block h-6 w-0.5 bg-[#E50914] animate-pulse" />
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            &ldquo;{PROFILE.heroTagline}&rdquo;
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/Mula_Maheswar_Reddy_Resume.pdf"
              download="Mula_Maheswar_Reddy_Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#E50914] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(229,9,20,0.45)] transition-all hover:bg-[#c50812] hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(229,9,20,0.7)]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </a>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all hover:border-[#E50914]/60 hover:bg-[#E50914]/10"
            >
              <FolderGit2 className="h-4 w-4 text-[#E50914]" />
              View My Projects
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2.5 rounded-xl border border-transparent px-5 py-3.5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[#E50914]"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Actual Profile Photo + 3D Rotating Elements + Floating Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div
            style={{
              transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transition: "transform 0.2s ease-out",
            }}
            className="relative flex items-center justify-center p-6"
          >
            {/* Outer 3D Rotating Geometric Rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-dashed border-[#E50914]/45 animate-spin-slow"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-white/15 animate-spin-reverse"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.22)_0%,transparent_70%)] blur-2xl"
            />

            {/* Profile Photo Frame with Animated Red Glowing Border */}
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full p-1.5 bg-gradient-to-tr from-[#E50914] via-white/30 to-[#E50914] animate-red-glow">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#111111]">
                <Image
                  src="/images/maheswarprofile.png"
                  alt="Mula Maheswar Reddy — QA Automation Engineer and Full Stack Web Developer"
                  fill
                  priority
                  sizes="(max-width: 640px) 256px, 320px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Floating Technology Icons */}
            {FLOATING_TECH.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  animate={{ y: [0, idx % 2 === 0 ? -8 : 8, 0] }}
                  transition={{
                    duration: 3.2 + idx * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`hidden sm:flex absolute ${item.pos} items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#080808]/90 px-3 py-2 text-xs font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
