"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Zap } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

function SplinePlaceholder() {
  return (
    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-accent/10 via-background to-accent/5 flex items-center justify-center">
      <div className="text-center space-y-3">
        <Cpu className="w-12 h-12 text-accent/40 mx-auto" />
        <p className="text-sm text-muted font-mono">Loading 3D Scene…</p>
      </div>
    </div>
  );
}

export default function Hero() {
  const isMobile = useIsMobile();
  const splineRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [SplineScene, setSplineScene] = useState<React.ComponentType<{
    scene: string;
    className?: string;
  }> | null>(null);

  // Intersection Observer: trigger when spline container is near viewport
  useEffect(() => {
    if (isMobile) return; // skip on mobile — we show a static fallback
    const el = splineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);

  // Dynamically import SplineScene only when visible
  useEffect(() => {
    if (!isVisible) return;
    import("@/components/ui/splite").then((mod) => {
      setSplineScene(() => mod.SplineScene);
    });
  }, [isVisible]);

  return (
    <section className="relative min-h-screen flex items-center justify-center circuit-bg scanline overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large gradient orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
        {/* Corner accents */}
        <svg className="absolute top-20 left-10 w-32 h-32 text-accent/10" viewBox="0 0 100 100">
          <path d="M0 50 L50 0 L50 20 L20 50 L50 80 L50 100 Z" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-20 right-10 w-32 h-32 text-accent/10 rotate-180" viewBox="0 0 100 100">
          <path d="M0 50 L50 0 L50 20 L20 50 L50 80 L50 100 Z" fill="currentColor" />
        </svg>
        {/* Horizontal circuit lines */}
        <div className="absolute top-1/3 left-0 w-1/4 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute top-2/3 right-0 w-1/4 h-px bg-gradient-to-l from-transparent via-accent/20 to-transparent" />
      </div>

      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-accent/20 bg-accent/5 text-sm font-mono"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-accent">SYSTEMS ONLINE</span>
              <span className="text-muted">|</span>
              <span className="text-muted">Ready to build</span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-foreground">We Engineer</span>
              <br />
              <span className="text-accent glow-text">Digital Systems</span>
              <br />
              <span className="text-foreground">That Perform</span>
            </motion.h1>

            {/* Sub copy */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-2xl text-lg sm:text-xl text-muted leading-relaxed mb-10"
            >
              Precision-crafted software from architecture to deployment.
              We build robust, scalable applications that power your business
              with mechanical reliability.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <a
                href="#contact"
                className="group flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-[#0a0b0f] font-semibold text-base hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-all duration-300"
              >
                Initialize Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="flex items-center gap-2 px-7 py-3.5 rounded-lg border border-border text-foreground font-semibold text-base hover:border-accent/40 hover:bg-accent/5 transition-all duration-300"
              >
                Explore Services
              </a>
            </motion.div>
          </div>

          {/* Right content — 3D Robot or mobile fallback */}
          <motion.div
            ref={splineRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 relative w-full h-[500px] lg:h-[600px]"
          >
            {isMobile ? (
              // Static fallback on mobile — saves ~4 MB Spline download + WebGL memory
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-accent/10 via-background to-accent/5 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Cpu className="w-16 h-16 text-accent/60 mx-auto" />
                  <p className="text-lg font-semibold text-accent font-mono">CC Robotics</p>
                </div>
              </div>
            ) : SplineScene ? (
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            ) : (
              <SplinePlaceholder />
            )}
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: "150+", label: "Projects Deployed" },
            { value: "99.9%", label: "Uptime Average" },
            { value: "50+", label: "Happy Clients" },
            { value: "24/7", label: "System Monitoring" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-accent">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Decorative bottom elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex items-center justify-center gap-3 text-muted/40"
        >
          <Cpu className="w-4 h-4" />
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          <Zap className="w-4 h-4" />
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          <Cpu className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
}
