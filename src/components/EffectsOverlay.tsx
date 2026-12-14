"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function EffectsOverlay() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isPointerFine, setIsPointerFine] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setIsPointerFine(fine);
    if (!fine) return;

    const handleMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {/* Page Loading Animation */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808]"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E50914]/60 bg-[#111111] shadow-[0_0_40px_rgba(229,9,20,0.45)]"
            >
              <span className="text-2xl font-extrabold tracking-tight text-white font-[family-name:var(--font-space-grotesk)]">
                MR<span className="text-[#E50914]">.</span>
              </span>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 140 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="mt-5 h-0.5 rounded-full bg-[#E50914]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#E50914] via-[#ff4d58] to-[#E50914] shadow-[0_0_10px_#E50914]"
      />

      {/* Custom Desktop Cursor */}
      {isPointerFine && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
        >
          <div
            style={{
              transform: `translate3d(${cursorPos.x - 16}px, ${cursorPos.y - 16}px, 0)`,
            }}
            className="h-8 w-8 rounded-full border border-[#E50914]/50 transition-transform duration-75 ease-out"
          />
          <div
            style={{
              transform: `translate3d(${cursorPos.x - 3}px, ${cursorPos.y - 3}px, 0)`,
            }}
            className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#E50914]"
          />
        </div>
      )}

      {/* Back to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.85 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#E50914]/50 bg-[#111111]/90 text-white shadow-[0_0_24px_rgba(229,9,20,0.4)] backdrop-blur-md transition-all hover:scale-110 hover:bg-[#E50914]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
