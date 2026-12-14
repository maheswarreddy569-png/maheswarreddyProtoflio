"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your message has been received."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please try emailing directly.");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)] max-w-3xl">
            Have a Project in Mind?{" "}
            <span className="text-[#E50914]">Let&apos;s Build Something Amazing.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Name
                  </p>
                  <p className="font-bold text-[var(--text-primary)]">
                    {PROFILE.name}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 rounded-xl p-2 -mx-2 transition-colors hover:bg-[#E50914]/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <p className="font-semibold text-[var(--text-primary)] break-all">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Phone Numbers
                  </p>
                  <a
                    href="tel:+919381467461"
                    className="block font-semibold text-[var(--text-primary)] hover:text-[#E50914] transition-colors"
                  >
                    +91 9381467461
                  </a>
                  <a
                    href="tel:+918186845464"
                    className="block text-sm text-[var(--text-secondary)] hover:text-[#E50914] transition-colors"
                  >
                    +91 8186845464 (Alternative)
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Direct Actions */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-card glass-card-hover flex items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4 text-[#E50914]" />
                Email Directly
              </a>
              <a
                href="tel:+919381467461"
                className="glass-card glass-card-hover flex items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
              >
                <Phone className="h-4 w-4 text-[#E50914]" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#E50914] focus:outline-none focus:ring-1 focus:ring-[#E50914]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#E50914] focus:outline-none focus:ring-1 focus:ring-[#E50914]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={120}
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Full-Stack Project / QA Automation Inquiry"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#E50914] focus:outline-none focus:ring-1 focus:ring-[#E50914]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project, role, or collaboration idea..."
                  className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#E50914] focus:outline-none focus:ring-1 focus:ring-[#E50914]"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2.5 rounded-xl border border-[#E50914]/50 bg-[#E50914]/15 px-4 py-3 text-sm text-[#ff6b73]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#E50914] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(229,9,20,0.45)] transition-all hover:bg-[#c50812] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
