"use client";

import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2, Play } from "lucide-react";

export default function SignIn() {
  const { signIn } = useAuthActions();
  const [flow, setFlow] = useState<"signIn" | "signUp">("signIn");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  return (
    <div className="relative min-h-screen bg-surface-0 flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Dot grid background */}
      <div className="dot-grid-fade absolute inset-0 z-0" />

      {/* Ambient gradient orbs */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-violet-500/10 blur-[160px]"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -25, 15, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-fuchsia-500/[0.08] blur-[140px]"
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 20, -30, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 mb-10 group">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 ring-1 ring-violet-500/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:ring-violet-500/40 group-hover:bg-violet-500/15">
            <Play className="w-4 h-4 text-violet-400 fill-violet-400" />
          </div>
          <span className="text-2xl font-bold tracking-[-0.02em] bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            LaunchReel
          </span>
        </Link>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full glass-strong rounded-3xl p-8 shadow-[0_0_80px_rgba(139,92,246,0.04)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
          style={{
            boxShadow:
              "0 0 80px rgba(139, 92, 246, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.04)",
          }}
        >
          {/* Heading */}
          <div className="text-center mb-8">
            <motion.h1
              key={flow}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-bold text-text-primary tracking-[-0.01em]"
            >
              {flow === "signIn" ? "Welcome back" : "Create your account"}
            </motion.h1>
            <motion.p
              key={`sub-${flow}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="text-text-secondary mt-2 text-sm"
            >
              {flow === "signIn"
                ? "Sign in to access your projects"
                : "Start creating cinematic promo videos"}
            </motion.p>
          </div>

          {/* Form */}
          <form
            className="flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setError(null);
              const formData = new FormData(e.target as HTMLFormElement);
              formData.set("flow", flow);
              void signIn("password", formData)
                .then(() => {
                  router.push("/dashboard");
                })
                .catch((error) => {
                  setError(error.message);
                  setLoading(false);
                });
            }}
          >
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-text-secondary pl-1">
                Email
              </label>
              <input
                className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 focus:bg-white/[0.05] outline-none transition-all duration-300"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-text-secondary pl-1">
                Password
              </label>
              <input
                className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 focus:bg-white/[0.05] outline-none transition-all duration-300"
                type="password"
                name="password"
                placeholder="••••••••"
                minLength={8}
                required
              />
              {flow === "signUp" && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="text-xs text-text-tertiary pl-1"
                >
                  Must be at least 8 characters
                </motion.p>
              )}
            </div>

            {/* Submit button */}
            <button
              className="bg-white text-zinc-950 font-semibold rounded-xl py-3 hover:bg-zinc-100 transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-1 flex items-center justify-center gap-2"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>
                    {flow === "signIn" ? "Signing in..." : "Creating account..."}
                  </span>
                </>
              ) : flow === "signIn" ? (
                "Sign in"
              ) : (
                "Create account"
              )}
            </button>

            {/* Toggle link */}
            <div className="flex flex-row gap-1.5 text-sm justify-center mt-1">
              <span className="text-text-tertiary">
                {flow === "signIn"
                  ? "Don\u2019t have an account?"
                  : "Already have an account?"}
              </span>
              <button
                type="button"
                className="text-violet-400 hover:text-violet-300 font-medium cursor-pointer transition-colors duration-200"
                onClick={() => {
                  setError(null);
                  setFlow(flow === "signIn" ? "signUp" : "signIn");
                }}
              >
                {flow === "signIn" ? "Sign up" : "Sign in"}
              </button>
            </div>

            {/* Error box */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="bg-red-500/[0.06] border border-red-500/20 rounded-2xl p-4"
              >
                <p className="text-red-400 text-sm text-center">{error}</p>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
