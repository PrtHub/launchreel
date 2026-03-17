"use client";

import { useConvexAuth, useQuery } from "convex/react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Film,
  LogOut,
  Trash2,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-0">
        <DashboardNav />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSkeleton />
        </main>
      </div>
    );
  }

  if (!isAuthenticated) {
    router.push("/signin");
    return null;
  }

  return (
    <div className="min-h-screen bg-surface-0">
      <DashboardNav />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardContent />
      </main>
    </div>
  );
}

function DashboardNav() {
  const { signOut } = useAuthActions();
  const router = useRouter();

  return (
    <header className="bg-surface-0/70 backdrop-blur-2xl border-b border-border-subtle sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2.5 font-bold text-lg">
          <div className="w-8 h-8 rounded-lg bg-violet-500/10 ring-1 ring-violet-500/20 flex items-center justify-center">
            <svg
              className="w-3.5 h-3.5 text-violet-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </div>
          <span className="text-text-primary font-semibold tracking-tight">
            LaunchReel
          </span>
        </a>
        <button
          onClick={() => void signOut().then(() => router.push("/signin"))}
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.04] rounded-lg px-3 py-1.5 transition-all duration-200 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </header>
  );
}

function LoadingSkeleton() {
  return (
    <>
      {/* Header skeleton */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="h-8 w-48 bg-white/[0.03] rounded-lg animate-pulse" />
          <div className="h-4 w-64 bg-white/[0.03] rounded-md animate-pulse mt-2" />
        </div>
        <div className="h-10 w-36 bg-white/[0.03] rounded-full animate-pulse" />
      </div>

      {/* Card skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-white/[0.03] rounded-2xl animate-pulse overflow-hidden"
          >
            {/* Gradient header area */}
            <div className="h-36 bg-white/[0.02]" />
            {/* Content area */}
            <div className="p-4 space-y-3">
              <div className="h-5 w-3/4 bg-white/[0.04] rounded-md" />
              <div className="flex items-center justify-between">
                <div className="h-3.5 w-20 bg-white/[0.04] rounded-md" />
                <div className="h-3.5 w-24 bg-white/[0.03] rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function DashboardContent() {
  const projects = useQuery(api.projects.list);
  const createProject = useMutation(api.projects.create);
  const deleteProject = useMutation(api.projects.remove);
  const router = useRouter();
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const id = await createProject({ title: "Untitled Project" });
      router.push(`/create/${id}`);
    } finally {
      setCreating(false);
    }
  };

  if (projects === undefined) {
    return <LoadingSkeleton />;
  }

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-[-0.02em]">
            Your Projects
          </h1>
          <p className="text-text-secondary mt-1">
            Create and manage your promo videos
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => void handleCreate()}
          disabled={creating}
          className="flex items-center gap-2 bg-white text-zinc-950 font-semibold rounded-full px-5 py-2.5 shadow-sm hover:bg-zinc-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.06)] transition-all duration-200 cursor-pointer disabled:opacity-50"
        >
          {creating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          New Project
        </motion.button>
      </div>

      {projects.length === 0 ? (
        <EmptyState onCreate={() => void handleCreate()} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {projects.map((project, i) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard
                  project={project}
                  onDelete={() => void deleteProject({ id: project._id })}
                  onClick={() => router.push(`/create/${project._id}`)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center py-24 text-center relative"
    >
      {/* Radial glow behind icon */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="glass rounded-2xl w-20 h-20 flex items-center justify-center mb-6 relative">
        <Film className="w-9 h-9 text-white/10" />
      </div>

      <h2 className="text-xl font-semibold text-text-primary mb-2 tracking-[-0.01em]">
        No projects yet
      </h2>
      <p className="text-text-secondary max-w-sm mb-8">
        Create your first project to turn screenshots into a stunning promo
        video.
      </p>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={onCreate}
        className="flex items-center gap-2 bg-white text-zinc-950 font-semibold rounded-full px-6 py-3 shadow-sm hover:bg-zinc-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.06)] transition-all duration-200 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Create your first project
      </motion.button>
    </motion.div>
  );
}

function ProjectCard({
  project,
  onDelete,
  onClick,
}: {
  project: {
    _id: string;
    title: string;
    status: string;
    _creationTime: number;
    background: string;
  };
  onDelete: () => void;
  onClick: () => void;
}) {
  const statusConfig = {
    draft: {
      label: "Draft",
      dotColor: "bg-zinc-400",
      textColor: "text-text-tertiary",
    },
    rendering: {
      label: "Rendering",
      dotColor: "bg-yellow-400",
      textColor: "text-yellow-400",
    },
    complete: {
      label: "Complete",
      dotColor: "bg-green-400",
      textColor: "text-green-400",
    },
  };
  const status =
    statusConfig[project.status as keyof typeof statusConfig] ||
    statusConfig.draft;

  const gradients: Record<string, string> = {
    "purple-gradient": "from-purple-600 to-indigo-600",
    "blue-gradient": "from-blue-600 to-cyan-600",
    "green-gradient": "from-green-600 to-emerald-600",
    "orange-gradient": "from-orange-600 to-red-600",
    "pink-gradient": "from-pink-600 to-rose-600",
  };
  const gradient =
    gradients[project.background] || gradients["purple-gradient"];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
      className="group bg-surface-1 border border-border-subtle rounded-2xl overflow-hidden hover:border-border-hover transition-all duration-300 cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
    >
      {/* Gradient header with noise overlay */}
      <div
        className={`h-36 bg-gradient-to-br ${gradient} flex items-center justify-center relative`}
      >
        {/* Noise overlay */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "128px 128px",
          }}
        />
        <Film className="w-10 h-10 text-white/20 relative z-10" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/40 backdrop-blur-sm hover:bg-red-500/90 text-white/60 hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer z-10"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Card content */}
      <div className="p-4">
        <h3 className="font-semibold text-text-primary truncate">
          {project.title}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <div className={`flex items-center gap-2 text-xs ${status.textColor}`}>
            <span
              className={`w-1.5 h-1.5 rounded-full ${status.dotColor} ${
                project.status === "rendering" ? "animate-pulse" : ""
              }`}
            />
            {status.label}
          </div>
          <span className="font-mono text-[11px] text-text-tertiary tracking-wider uppercase">
            {new Date(project._creationTime).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
