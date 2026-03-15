"use client";

import { motion } from "framer-motion";
import { Target, Users, Clock, Award } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision Engineering",
    description: "Every line of code is intentional. We don't ship bloat — we ship systems that do exactly what they need to.",
  },
  {
    icon: Users,
    title: "Transparent Process",
    description: "Real-time visibility into every sprint. You're never left wondering what's happening under the hood.",
  },
  {
    icon: Clock,
    title: "Reliable Delivery",
    description: "Deadlines are commitments, not suggestions. We plan rigorously and deliver consistently.",
  },
  {
    icon: Award,
    title: "Production-Grade Quality",
    description: "Automated testing, code reviews, and security audits are standard — not optional add-ons.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 bg-surface">
      <div className="absolute inset-0 circuit-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-sm text-accent tracking-widest uppercase">
              // About
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Built by Engineers,
              <br />
              <span className="text-accent">for Engineers</span>
            </h2>
            <p className="mt-6 text-muted text-lg leading-relaxed">
              We&apos;re a team of senior software engineers who believe great software
              is built through discipline, not improvisation. Every project we take on
              gets the same treatment: systematic planning, clean architecture,
              and relentless testing.
            </p>
            <p className="mt-4 text-muted text-lg leading-relaxed">
              From startups launching their first product to enterprises
              modernizing legacy systems — we bring the same engineering rigor
              to every engagement.
            </p>

            {/* Mini stats */}
            <div className="mt-10 flex gap-10">
              <div>
                <div className="text-3xl font-bold font-mono text-accent">8+</div>
                <div className="text-sm text-muted mt-1">Years in operation</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-accent">30+</div>
                <div className="text-sm text-muted mt-1">Engineers on staff</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-accent">12</div>
                <div className="text-sm text-muted mt-1">Countries served</div>
              </div>
            </div>
          </motion.div>

          {/* Right — value cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-5 rounded-2xl border border-border bg-[#0a0b0f] hover:border-accent/20 transition-all duration-300 group"
              >
                <div className="mb-3 inline-flex p-2.5 rounded-lg bg-accent/8 border border-accent/10 group-hover:bg-accent/15 transition-colors">
                  <v.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-base font-semibold mb-2">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
