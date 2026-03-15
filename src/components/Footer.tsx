"use client";

import { Bot, Github, Linkedin, Twitter } from "lucide-react";

const links = {
  services: [
    { label: "Web Applications", href: "#services" },
    { label: "Mobile Development", href: "#services" },
    { label: "Cloud Infrastructure", href: "#services" },
    { label: "AI & Automation", href: "#services" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Our Process", href: "#process" },
    { label: "Tech Stack", href: "#tech" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-[#080910]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <Bot className="w-6 h-6 text-accent" />
              <span className="font-mono text-base font-bold tracking-tight">
                <span className="text-accent">CC</span>
                <span className="text-foreground">_Robotics</span>
              </span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Precision-engineered software solutions. From architecture to
              deployment, we build systems that perform.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-5">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-lg border border-border text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono text-sm text-accent mb-4 tracking-wide">
              Services
            </h4>
            <ul className="space-y-2.5">
              {links.services.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-mono text-sm text-accent mb-4 tracking-wide">
              Company
            </h4>
            <ul className="space-y-2.5">
              {links.company.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-mono text-sm text-accent mb-4 tracking-wide">
              Updates
            </h4>
            <p className="text-sm text-muted mb-4">
              Subscribe for engineering insights and project updates.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-surface border border-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-all"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-accent/10 text-accent text-sm font-medium border border-accent/20 hover:bg-accent/20 transition-all cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/50 font-mono">
            &copy; {new Date().getFullYear()} CC_Robotics. All systems reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted/50 hover:text-muted transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted/50 hover:text-muted transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
