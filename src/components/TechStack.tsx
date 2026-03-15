"use client";

import { motion } from "framer-motion";

const techCategories = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Python", "Go", "Rust", "Java", "GraphQL"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform"],
  },
  {
    label: "Data & AI",
    items: ["PostgreSQL", "MongoDB", "Redis", "TensorFlow", "PyTorch", "OpenAI"],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="relative py-28 px-6">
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
            // Technology
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Core <span className="text-accent">Modules</span>
          </h2>
          <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
            Battle-tested technologies assembled for maximum reliability.
            We select the right tools for every mission.
          </p>
        </motion.div>

        {/* Tech grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((category, catIdx) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="font-mono text-sm text-accent mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                {category.label}
              </h3>
              <div className="space-y-2.5">
                {category.items.map((item) => (
                  <div
                    key={item}
                    className="group flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/5 transition-colors duration-200 cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/30 group-hover:bg-accent transition-colors duration-200" />
                    <span className="text-sm text-muted group-hover:text-foreground transition-colors duration-200">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10 text-sm text-muted/60 font-mono"
        >
          + many more tools selected per project requirements
        </motion.p>
      </div>
    </section>
  );
}
