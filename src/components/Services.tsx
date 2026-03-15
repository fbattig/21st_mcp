"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Cog,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Applications",
    description:
      "Full-stack web platforms built with modern frameworks. React, Next.js, and Node.js architectures optimized for performance and scale.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Cross-platform mobile applications with native feel. Swift, Kotlin, and React Native solutions tailored to your users.",
    tags: ["iOS", "Android", "React Native"],
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Cloud-native architectures on AWS, Azure, and GCP. Containerized deployments with automated scaling and monitoring.",
    tags: ["AWS", "Docker", "Kubernetes"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "Intelligent systems that learn and adapt. Machine learning models, NLP pipelines, and robotic process automation.",
    tags: ["ML", "NLP", "RPA"],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Hardened systems from the ground up. Security audits, penetration testing, and compliance-ready architectures.",
    tags: ["Pen Testing", "Compliance", "Hardening"],
  },
  {
    icon: Cog,
    title: "DevOps & CI/CD",
    description:
      "Streamlined pipelines from commit to production. Automated testing, deployment, and infrastructure as code.",
    tags: ["GitHub Actions", "Terraform", "IaC"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="relative py-28 px-6">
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
            // Services
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            System <span className="text-accent">Capabilities</span>
          </h2>
          <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
            End-to-end software engineering services designed with precision.
            Each module built to integrate seamlessly into your tech ecosystem.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative p-7 rounded-2xl border border-border bg-surface hover:border-accent/30 hover:bg-surface-light transition-all duration-500"
            >
              {/* Icon */}
              <div className="mb-5 inline-flex p-3 rounded-xl bg-accent/8 border border-accent/10 group-hover:bg-accent/15 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent/5 text-accent/70 border border-accent/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden rounded-tr-2xl">
                <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
