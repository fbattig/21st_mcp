"use client";

import { motion } from "framer-motion";
import { Search, Pencil, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    phase: "01",
    title: "Discovery & Analysis",
    description:
      "We analyze your requirements, map technical constraints, and define success metrics. Deep diagnostics before any code is written.",
  },
  {
    icon: Pencil,
    phase: "02",
    title: "Architecture & Design",
    description:
      "System blueprints, database schemas, API contracts, and UI/UX wireframes. Every component planned before assembly begins.",
  },
  {
    icon: Code2,
    phase: "03",
    title: "Development & Testing",
    description:
      "Agile sprints with continuous integration. Every commit tested, every build verified. Real-time progress dashboards.",
  },
  {
    icon: Rocket,
    phase: "04",
    title: "Deploy & Optimize",
    description:
      "Zero-downtime deployments, performance monitoring, and iterative optimization. Your system, launched and evolving.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 px-6 bg-surface">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 circuit-bg opacity-50" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-sm text-accent tracking-widest uppercase">
            // Process
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Build <span className="text-accent">Protocol</span>
          </h2>
          <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
            A systematic approach to software delivery. Four phases,
            zero guesswork.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative lg:flex items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } lg:mb-20`}
              >
                {/* Content card */}
                <div className={`lg:w-[calc(50%-40px)] ${index % 2 === 0 ? "lg:pr-0" : "lg:pl-0"}`}>
                  <div className="p-7 rounded-2xl border border-border bg-[#0a0b0f] hover:border-accent/20 transition-all duration-300 group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/15 group-hover:bg-accent/20 transition-colors">
                        <step.icon className="w-5 h-5 text-accent" />
                      </div>
                      <span className="font-mono text-3xl font-bold text-accent/30">
                        {step.phase}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center node (desktop) */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 items-center justify-center">
                  <div className="relative w-4 h-4 rounded-full bg-accent/30 border-2 border-accent pulse-ring" />
                </div>

                {/* Spacer */}
                <div className="lg:w-[calc(50%-40px)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
