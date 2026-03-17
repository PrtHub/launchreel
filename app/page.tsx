import Link from "next/link";
import {
  Play,
  Monitor,
  Search,
  MousePointerClick,
  Music,
  Upload,
  LayoutPanelTop,
  Palette,
  Download,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  FadeInSection,
  HeroVisual,
  AnimatedGradientOrb,
  MarqueeSection,
} from "@/components/LandingAnimations";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const features = [
  {
    icon: Monitor,
    title: "3D Device Frames",
    description:
      "Screenshots wrapped in sleek browser and phone mockups that make your product look stunning.",
  },
  {
    icon: Search,
    title: "Smart Zoom & Pan",
    description:
      "Cinematic camera movements that automatically zoom into key areas of your interface.",
  },
  {
    icon: MousePointerClick,
    title: "Fake Cursor Animation",
    description:
      "Simulated cursor clicks with smooth ripple effects that guide viewers through the experience.",
  },
  {
    icon: Music,
    title: "Beat-Synced Audio",
    description:
      "Transitions automatically sync to the music beat for a polished, professional feel.",
  },
];

const steps = [
  {
    icon: Upload,
    step: 1,
    title: "Upload",
    description: "Drag & drop 3-5 screenshots of your product",
  },
  {
    icon: LayoutPanelTop,
    step: 2,
    title: "Storyboard",
    description: "Add text captions & cursor positions",
  },
  {
    icon: Palette,
    step: 3,
    title: "Style",
    description: "Pick backgrounds, frames & music",
  },
  {
    icon: Download,
    step: 4,
    title: "Export",
    description: "Get a polished MP4 video in seconds",
  },
];

const testimonials = [
  {
    quote:
      "Made a promo video for my SaaS in literally 2 minutes. The cursor animation alone made it look like a professional agency made it. Insane tool.",
    name: "Marc Louvion",
    handle: "@marc_louvion",
    initials: "ML",
    color: "bg-violet-500",
  },
  {
    quote:
      "Used to spend $200 on Fiverr every launch. Now I make better videos myself in under 2 minutes. Most underrated tool for indie hackers right now.",
    name: "Andrea González",
    handle: "@andreagdev",
    initials: "AG",
    color: "bg-fuchsia-500",
  },
  {
    quote:
      "The before vs after difference is wild. My Product Hunt launch video got 3x more clicks than my previous static screenshots. Total no-brainer.",
    name: "Thomas Park",
    handle: "@thomasparkdev",
    initials: "TP",
    color: "bg-blue-500",
  },
];

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying things out",
    badge: null,
    features: [
      "Unlimited videos",
      "720p export quality",
      "Watermark included",
      "All transitions & effects",
    ],
    cta: "Get Started Free",
    href: "/dashboard",
    highlight: false,
  },
  {
    name: "Pay Per Launch",
    price: "$9",
    period: "one-time",
    description: "For a single product launch",
    badge: null,
    features: [
      "Single 4K export",
      "No watermark",
      "All transitions & effects",
      "Commercial license",
    ],
    cta: "Buy One Export",
    href: "/dashboard",
    highlight: false,
  },
  {
    name: "Lifetime",
    price: "$99",
    period: "one-time",
    description: "Unlimited launches, forever",
    badge: "Best Value",
    features: [
      "Unlimited 4K exports",
      "No watermark",
      "Priority rendering",
      "All future features",
    ],
    cta: "Get Lifetime Access",
    href: "/dashboard",
    highlight: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-0 text-text-primary">
      {/* ── Navbar ───────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-surface-0/70 backdrop-blur-2xl border-b border-border-subtle">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 ring-1 ring-violet-500/20">
              <Play className="h-3.5 w-3.5 fill-violet-400 text-violet-400" />
            </div>
            <span className="text-lg font-bold tracking-[-0.02em]">
              LaunchReel
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/signin"
              className="hidden text-sm text-text-secondary hover:text-text-primary transition-colors duration-200 sm:block"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.15)] hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Dot grid background */}
        <div className="dot-grid-fade absolute inset-0 -z-10" />

        {/* Background glow orbs */}
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[700px] w-[900px] -translate-x-1/2">
          <div className="absolute inset-0 rounded-full bg-violet-600/[0.07] blur-[120px]" />
          <div className="absolute left-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-fuchsia-500/[0.04] blur-[100px]" />
          <div className="absolute right-1/4 top-1/3 h-[300px] w-[300px] rounded-full bg-violet-400/[0.05] blur-[80px]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:pt-36">
          <div className="text-center">
            <FadeInSection>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/[0.08] px-4 py-1.5 text-sm text-text-secondary">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                No video editing skills required
              </div>
            </FadeInSection>

            <FadeInSection delay={0.1}>
              <h1 className="mx-auto max-w-4xl text-4xl font-black leading-[1.1] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl">
                Turn Screenshots into{" "}
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Cinematic Promo Videos
                </span>
              </h1>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-text-secondary sm:text-xl">
                Upload 3 screenshots. Get a stunning 15-second video. Ready for
                Twitter, LinkedIn, and Product Hunt&nbsp;&mdash; in under 2
                minutes.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/dashboard"
                  className="shimmer-btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-3.5 text-base font-semibold text-zinc-950 transition-all duration-200 hover:bg-zinc-100 hover:shadow-[0_0_40px_rgba(255,255,255,0.12)]"
                >
                  Start Creating&nbsp;&mdash; It&apos;s Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-8 py-3.5 text-base font-medium text-text-secondary transition-all duration-200 hover:border-border-hover hover:bg-white/[0.03] hover:text-text-primary"
                >
                  See How It Works
                </a>
              </div>

              {/* Social proof */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-text-tertiary">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {[
                      { i: "M", bg: "bg-violet-500" },
                      { i: "S", bg: "bg-fuchsia-500" },
                      { i: "P", bg: "bg-blue-500" },
                      { i: "A", bg: "bg-emerald-500" },
                    ].map(({ i, bg }) => (
                      <div
                        key={i}
                        className={`flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-surface-0 text-[9px] font-bold text-white ${bg}`}
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <span>2,400+ makers</span>
                </div>
                <span className="hidden text-white/10 sm:block">|</span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <svg
                      key={idx}
                      className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                  <span className="ml-1">4.9 / 5 rating</span>
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* Hero visual mockup */}
          <div className="mt-16 sm:mt-20">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ── Marquee ticker ───────────────────────────────────────── */}
      <MarqueeSection />

      {/* ── Features Section ─────────────────────────────────────── */}
      <section id="features" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeInSection>
            <div className="text-center">
              <span className="text-violet-400 bg-violet-400/10 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase inline-flex">
                Features
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl">
                Everything you need for a{" "}
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  killer launch video
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-text-secondary leading-[1.7]">
                Professional-quality promo videos without the professional price
                tag or steep learning curve.
              </p>
            </div>
          </FadeInSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {features.map((feature, i) => (
              <FadeInSection key={feature.title} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-1 p-6 transition-all duration-500 hover:border-violet-500/20 hover:bg-surface-2 hover:shadow-[0_0_40px_rgba(139,92,246,0.08)] sm:p-8">
                  {/* Top gradient line on hover */}
                  <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-500/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {/* Large faint number */}
                  <span className="pointer-events-none absolute right-5 top-4 select-none text-6xl font-black leading-none text-white/2.5">
                    0{i + 1}
                  </span>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/[0.07] ring-1 ring-violet-500/15 transition-all duration-500 group-hover:bg-violet-500/12 group-hover:ring-violet-500/25">
                    <feature.icon className="h-6 w-6 text-violet-400" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works Section ─────────────────────────────────── */}
      <section id="how-it-works" className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeInSection>
            <div className="text-center">
              <span className="text-violet-400 bg-violet-400/10 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase inline-flex">
                How It Works
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl">
                From screenshots to video in{" "}
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  4 simple steps
                </span>
              </h2>
            </div>
          </FadeInSection>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <FadeInSection key={step.title} delay={i * 0.12}>
                <div className="relative text-center">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="absolute left-[calc(50%+40px)] top-9 hidden h-px w-[calc(100%-80px)] bg-white/[0.06] lg:block" />
                  )}

                  <div className="glass mx-auto mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-2xl">
                    <step.icon className="h-8 w-8 text-violet-400" />
                  </div>
                  <div className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full ring-1 ring-violet-500/20 bg-violet-500/10 text-xs font-bold text-violet-400">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {step.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials Section ─────────────────────────────────── */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeInSection>
            <div className="text-center">
              <span className="inline-flex rounded-full bg-violet-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-violet-400">
                Testimonials
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl">
                Makers love{" "}
                <span className="bg-linear-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  LaunchReel
                </span>
              </h2>
            </div>
          </FadeInSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <FadeInSection key={t.name} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-2xl border border-border-subtle bg-surface-1 p-6 transition-colors duration-300 hover:border-violet-500/20">
                  <p className="flex-1 text-sm leading-relaxed text-text-secondary">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${t.color}`}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{t.name}</div>
                      <div className="text-xs text-text-tertiary">
                        {t.handle}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Section ──────────────────────────────────────── */}
      <section id="pricing" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeInSection>
            <div className="text-center">
              <span className="text-violet-400 bg-violet-400/10 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase inline-flex">
                Pricing
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl">
                Simple,{" "}
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  transparent pricing
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-text-secondary">
                Start free. Pay only when you need higher quality exports.
              </p>
            </div>
          </FadeInSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {pricingTiers.map((tier, i) => (
              <FadeInSection key={tier.name} delay={i * 0.1}>
                <div
                  className={`relative flex flex-col rounded-2xl p-6 sm:p-8 ${
                    tier.highlight
                      ? "animated-border border border-violet-500/20 bg-linear-to-b from-violet-500/8 to-violet-500/2 shadow-[0_0_80px_rgba(139,92,246,0.12),0_0_40px_rgba(139,92,246,0.06)]"
                      : "border border-border-subtle bg-surface-1"
                  }`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 px-4 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]">
                        {tier.badge}
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {tier.description}
                    </p>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold tracking-[-0.02em]">
                        {tier.price}
                      </span>
                      <span className="text-sm text-text-tertiary">
                        {tier.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mb-8 flex flex-1 flex-col gap-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm text-text-secondary"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-400/70" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={tier.href}
                    className={`block rounded-full py-3 text-center text-sm font-semibold transition-all duration-200 ${
                      tier.highlight
                        ? "bg-white text-zinc-950 hover:bg-zinc-100 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                        : "border border-border-subtle text-text-secondary hover:border-border-hover hover:bg-white/[0.03] hover:text-text-primary"
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────── */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeInSection>
            <div className="relative overflow-hidden glass rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-24">
              {/* Animated gradient orbs inside the card */}
              <AnimatedGradientOrb className="left-1/4 top-0 -z-10 opacity-60" />
              <AnimatedGradientOrb className="right-1/4 bottom-0 -z-10 opacity-40" />

              <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl">
                Ready to make your product look{" "}
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  incredible
                </span>
                ?
              </h2>
              <p className="relative mx-auto mt-4 max-w-lg leading-[1.7] text-text-secondary">
                Join 2,400+ makers creating eye-catching promo videos.{" "}
                <span className="font-medium text-violet-300">
                  Limited lifetime spots remaining.
                </span>
              </p>
              <div className="relative mt-10">
                <Link
                  href="/dashboard"
                  className="shimmer-btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-3.5 text-base font-semibold text-zinc-950 transition-all duration-200 hover:bg-zinc-100 hover:shadow-[0_0_40px_rgba(255,255,255,0.12)]"
                >
                  Start Creating for Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="border-t border-border-subtle py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/10 ring-1 ring-violet-500/20">
              <Play className="h-3 w-3 fill-violet-400 text-violet-400" />
            </div>
            <span className="text-sm font-semibold text-text-tertiary">
              LaunchReel
            </span>
          </div>
          <p className="text-sm text-text-tertiary">
            &copy; {new Date().getFullYear()} LaunchReel. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
