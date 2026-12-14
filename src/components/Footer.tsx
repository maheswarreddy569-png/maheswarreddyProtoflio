import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E50914]/60 bg-[#080808] text-xs font-extrabold text-white">
                MR<span className="text-[#E50914]">.</span>
              </span>
              <span className="text-base font-extrabold tracking-wider text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
                MULA MAHESWAR REDDY
              </span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
              &ldquo;{PROFILE.brandTagline}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--text-secondary)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-1.5 hover:text-[#E50914] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#E50914]" />
              {PROFILE.email}
            </a>
            <a
              href="tel:+919381467461"
              className="flex items-center gap-1.5 hover:text-[#E50914] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#E50914]" />
              +91 9381467461
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
          <p>
            QA Automation Engineer &bull; Full Stack Web Developer &bull; Software Developer
          </p>
        </div>
      </div>
    </footer>
  );
}
