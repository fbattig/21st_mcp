"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "CC Robotics transformed our legacy platform into a modern, scalable system. Their engineering discipline is unmatched — every decision was deliberate and well-documented.",
    name: "Sarah Chen",
    role: "CTO, FinFlow Technologies",
    initials: "SC",
  },
  {
    quote:
      "They didn't just build our app — they architected a system that's been running at 99.99% uptime for two years. That's the kind of reliability you can't fake.",
    name: "Marcus Rivera",
    role: "VP Engineering, LogiTrack",
    initials: "MR",
  },
  {
    quote:
      "The team's systematic approach to our AI pipeline saved us months of iteration. Clean code, clear communication, zero surprises. Exactly what we needed.",
    name: "Aisha Patel",
    role: "Head of Product, DataSphere",
    initials: "AP",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-accent tracking-widest uppercase">
            // Testimonials
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Client <span className="text-accent">Reports</span>
          </h2>
          <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
            Field-tested results from the teams we&apos;ve partnered with.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-7 rounded-2xl border border-border bg-surface hover:border-accent/20 transition-all duration-300 flex flex-col"
            >
              <Quote className="w-8 h-8 text-accent/20 mb-4" />
              <p className="text-foreground/90 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-xs font-mono font-bold text-accent">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
