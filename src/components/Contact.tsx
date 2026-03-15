"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, wire this up to your backend / API endpoint
  };

  return (
    <section id="contact" className="relative py-28 px-6 bg-surface">
      <div className="absolute inset-0 circuit-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-accent tracking-widest uppercase">
            // Contact
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Open a <span className="text-accent">Channel</span>
          </h2>
          <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
            Ready to start building? Send us a signal and we&apos;ll respond
            within 24 hours with a technical assessment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 rounded-2xl border border-border bg-[#0a0b0f]">
              <h3 className="font-semibold text-lg mb-5">Direct Lines</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/15">
                    <Mail className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Email</div>
                    <div className="text-sm text-muted mt-0.5">hello@ccrobotics.dev</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/15">
                    <Phone className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Phone</div>
                    <div className="text-sm text-muted mt-0.5">+1 (555) 0199</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/15">
                    <MapPin className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Location</div>
                    <div className="text-sm text-muted mt-0.5">
                      Remote-first, worldwide
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response time badge */}
            <div className="p-5 rounded-2xl border border-accent/15 bg-accent/5">
              <div className="flex items-center gap-2 text-accent text-sm font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                Avg. response time: &lt; 4 hours
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl border border-accent/20 bg-[#0a0b0f]">
                <CheckCircle className="w-14 h-14 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-2">Signal Received</h3>
                <p className="text-muted max-w-sm">
                  Your message has been transmitted successfully. Our team will
                  respond within 24 hours with a technical assessment.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-7 rounded-2xl border border-border bg-[#0a0b0f] space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="subject">
                    Project Type
                  </label>
                  <select
                    id="subject"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all appearance-none cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select project type
                    </option>
                    <option>Web Application</option>
                    <option>Mobile Application</option>
                    <option>Cloud Infrastructure</option>
                    <option>AI / Machine Learning</option>
                    <option>DevOps & CI/CD</option>
                    <option>Security Audit</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="budget">
                    Estimated Budget
                  </label>
                  <select
                    id="budget"
                    className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all appearance-none cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select budget range
                    </option>
                    <option>$5K - $15K</option>
                    <option>$15K - $50K</option>
                    <option>$50K - $150K</option>
                    <option>$150K+</option>
                    <option>Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="message">
                    Project Brief
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Describe your project, goals, and timeline..."
                    className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent text-[#0a0b0f] font-semibold text-sm hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Transmit Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
