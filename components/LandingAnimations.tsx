"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  FadeInSection – blur-in reveal                                     */
/* ------------------------------------------------------------------ */
export function FadeInSection({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  AnimatedGradientOrb – ambient glow effect                          */
/* ------------------------------------------------------------------ */
export function AnimatedGradientOrb({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute ${className ?? ""}`}>
      {/* Primary violet orb */}
      <motion.div
        className="absolute h-[320px] w-[320px] rounded-full bg-violet-500/15 blur-[100px]"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Secondary fuchsia orb */}
      <motion.div
        className="absolute left-20 top-10 h-[260px] w-[260px] rounded-full bg-fuchsia-500/10 blur-[100px]"
        animate={{
          x: [0, -30, 25, 0],
          y: [0, 25, -15, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Tertiary accent orb */}
      <motion.div
        className="absolute -left-10 top-20 h-[200px] w-[200px] rounded-full bg-violet-400/8 blur-[80px]"
        animate={{
          x: [0, 20, -30, 0],
          y: [0, -20, 10, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MarqueeSection – horizontal scrolling ticker                       */
/* ------------------------------------------------------------------ */
const marqueeItems = [
  "Product Hunt Launches",
  "Twitter / X Announcements",
  "LinkedIn Updates",
  "App Store Previews",
  "Indie Hacker Posts",
  "Demo Day Pitches",
  "Newsletter Features",
  "YouTube Shorts",
];

export function MarqueeSection() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.04] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface-0 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface-0 to-transparent" />
      <div className="marquee-track flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <div key={i} className="flex shrink-0 items-center">
            <span className="px-6 text-sm font-medium text-text-tertiary">
              {item}
            </span>
            <span className="text-lg text-text-tertiary/30">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HeroVisual – premium browser mockup with floating stat cards       */
/* ------------------------------------------------------------------ */
export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.9,
        delay: 0.3,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative mx-auto w-full max-w-2xl"
      style={{ perspective: 1200 }}
    >
      {/* Floating stat card – top right */}
      <motion.div
        className="absolute -right-6 top-6 z-20 hidden lg:block"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass-strong rounded-2xl px-4 py-3 shadow-2xl shadow-black/40"
        >
          <div className="mb-1.5 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-green-400"
              style={{ boxShadow: "0 0 8px rgba(74,222,128,0.8)" }}
            />
            <span className="text-[11px] font-medium text-white/50">
              Rendering
            </span>
          </div>
          <div className="text-lg font-bold tracking-tight text-white">
            15s video
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
              animate={{ width: ["15%", "100%", "15%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating stat card – bottom left */}
      <motion.div
        className="absolute -left-6 bottom-14 z-20 hidden lg:block"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
          className="glass-strong rounded-2xl px-4 py-3 shadow-2xl shadow-black/40"
        >
          <div className="mb-1 text-[11px] text-white/50">Export quality</div>
          <div className="text-lg font-bold tracking-tight text-white">
            4K Ultra HD
          </div>
          <div className="mt-1.5 flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="h-3 w-3 fill-yellow-400 text-yellow-400"
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Floating browser window */}
      <motion.div
        animate={{
          rotateY: [0, 1, 0, -1, 0],
          rotateX: [0, -0.5, 0, 0.5, 0],
          y: [0, -3, 0, 3, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative rounded-2xl border border-white/[0.08] bg-surface-1 shadow-2xl shadow-violet-500/5 overflow-hidden"
      >
        {/* Browser chrome – monochrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-surface-0/80">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <div className="ml-3 flex-1 h-6 rounded-md bg-white/[0.04] flex items-center px-3">
            <span className="text-[10px] text-white/20 font-mono tracking-wider">
              launchreel.app/dashboard
            </span>
          </div>
        </div>

        {/* Fake dashboard content */}
        <div className="p-6 space-y-4 min-h-[280px] sm:min-h-[340px] bg-surface-0">
          {/* Top nav mock */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded bg-violet-500/20 ring-1 ring-violet-500/10" />
              <div className="h-3 w-20 rounded bg-white/[0.06]" />
            </div>
            <div className="flex gap-2">
              <div className="h-3 w-12 rounded bg-white/[0.06]" />
              <div className="h-3 w-12 rounded bg-white/[0.06]" />
              <div className="h-6 w-20 rounded-md bg-violet-500/20 ring-1 ring-violet-500/10" />
            </div>
          </div>

          {/* Hero area mock */}
          <div className="mt-6 space-y-3">
            <div className="h-5 w-3/4 rounded bg-white/[0.08]" />
            <div className="h-4 w-1/2 rounded bg-white/[0.04]" />
          </div>

          {/* Purple-tinted glass cards */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            {[
              "bg-violet-500/[0.06] border-violet-500/10",
              "bg-violet-400/[0.05] border-violet-400/10",
              "bg-fuchsia-500/[0.05] border-fuchsia-500/10",
            ].map((classes, i) => (
              <div
                key={i}
                className={`h-24 rounded-xl ${classes} border backdrop-blur-sm`}
              >
                <div className="p-3 space-y-2">
                  <div className="h-2 w-8 rounded bg-white/[0.08]" />
                  <div className="h-6 w-12 rounded bg-white/[0.06]" />
                  <div className="h-1.5 w-full rounded bg-white/[0.04]" />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom bar mock */}
          <div className="flex gap-2 mt-4">
            <div className="h-8 flex-1 rounded-lg bg-white/[0.04]" />
            <div className="h-8 w-24 rounded-lg bg-violet-500/20 ring-1 ring-violet-500/10" />
          </div>
        </div>

        {/* Animated cursor */}
        <motion.div
          className="absolute bottom-20 right-24 z-10"
          animate={{
            x: [0, -30, -30, 10, 0],
            y: [0, -20, -50, -30, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="white"
            className="drop-shadow-lg"
          >
            <path d="M5 3l14 8-6.5 1.5L11 19z" />
          </svg>
          {/* Cursor ripple – violet */}
          <motion.div
            className="absolute top-3 left-3 h-6 w-6 rounded-full bg-violet-400/30"
            animate={{ scale: [0, 2.5, 0], opacity: [0.6, 0, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 1.5,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Layered glow effects beneath */}
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-violet-500/[0.07] blur-2xl" />
      <div className="absolute -inset-8 -z-20 rounded-3xl bg-violet-600/[0.04] blur-[60px]" />
      <div className="absolute -inset-16 -z-30 rounded-3xl bg-fuchsia-500/[0.03] blur-[80px]" />
    </motion.div>
  );
}
