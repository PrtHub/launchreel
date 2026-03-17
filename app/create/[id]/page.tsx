"use client";

import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useParams, useRouter } from "next/navigation";
import { useState, useCallback, useRef } from "react";
import type { Id } from "../../../convex/_generated/dataModel";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  Type,
  Palette,
  Play,
  Loader2,
  X,
  MousePointer2,
  Check,
  Music,
  Monitor,
  Smartphone,
  Tablet,
  Download,
} from "lucide-react";
import { VideoPreview } from "../../../components/VideoPreview";
import type { SceneData } from "../../../remotion/types";

const STEPS = [
  { id: 1, label: "Upload", icon: Upload },
  { id: 2, label: "Storyboard", icon: Type },
  { id: 3, label: "Style", icon: Palette },
  { id: 4, label: "Preview", icon: Play },
] as const;

const BACKGROUNDS = [
  { id: "purple-gradient", label: "Purple Haze", colors: "from-purple-600 to-indigo-600" },
  { id: "blue-gradient", label: "Ocean Blue", colors: "from-blue-600 to-cyan-600" },
  { id: "green-gradient", label: "Forest Green", colors: "from-green-600 to-emerald-600" },
  { id: "orange-gradient", label: "Sunset", colors: "from-orange-600 to-red-600" },
  { id: "pink-gradient", label: "Rose", colors: "from-pink-600 to-rose-600" },
  { id: "dark-gradient", label: "Dark Mode", colors: "from-zinc-800 to-zinc-900" },
];

const DEVICE_FRAMES = [
  { id: "macbook", label: "MacBook Pro", icon: Monitor },
  { id: "ipad", label: "iPad Pro", icon: Tablet },
  { id: "iphone", label: "iPhone 15", icon: Smartphone },
  { id: "pixel", label: "Android (Pixel)", icon: Smartphone },
  { id: "safari", label: "Safari", icon: Monitor },
  { id: "chrome", label: "Chrome", icon: Monitor },
  { id: "none", label: "No Frame", icon: Monitor },
];

const AUDIO_TRACKS = [
  { id: "upbeat-1", label: "Upbeat Energy", duration: "0:15" },
  { id: "chill-1", label: "Chill Vibes", duration: "0:15" },
  { id: "corporate-1", label: "Corporate Clean", duration: "0:15" },
  { id: "electronic-1", label: "Tech Future", duration: "0:15" },
  { id: "none", label: "No Audio", duration: "-" },
];

const ASPECT_RATIOS = [
  { id: "16:9", label: "Landscape", sub: "16:9", icon: Monitor },
  { id: "9:16", label: "Vertical", sub: "9:16", icon: Smartphone },
  { id: "1:1", label: "Square", sub: "1:1", icon: Smartphone },
] as const;

const CAPTION_STYLES = [
  { id: "glass", label: "Glass Prism", desc: "Ultra-clean frosted look" },
  { id: "neon", label: "Neon Glow", desc: "Vibrant glowing typography" },
  { id: "cyber", label: "Cyberpunk", desc: "Digital glitch aesthetic" },
  { id: "retro", label: "Vintage Mono", desc: "Classic typewriter feel" },
];

const MOTION_STYLES = [
  { id: "smooth", label: "Smooth & Steady", desc: "Slow, elegant transitions" },
  { id: "energetic", label: "High Energy", desc: "Punchy, fast-paced motion" },
  { id: "elegant", label: "Modern Luxury", desc: "Subtle, high-end physics" },
];

const LOGO_POSITIONS = [
  { id: "top-left", label: "Top Left" },
  { id: "top-right", label: "Top Right" },
  { id: "bottom-left", label: "Bottom Left" },
  { id: "bottom-right", label: "Bottom Right" },
] as const;

export default function CreateProject() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as Id<"projects">;
  const [step, setStep] = useState(1);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-0 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    router.push("/signin");
    return null;
  }

  return (
    <div className="min-h-screen bg-surface-0 flex flex-col">
      <EditorNav projectId={projectId} />
      <StepIndicator currentStep={step} />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {step === 1 && (
          <StepUpload projectId={projectId} onNext={() => setStep(2)} />
        )}
        {step === 2 && (
          <StepStoryboard
            projectId={projectId}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <StepStyle
            projectId={projectId}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <StepPreview projectId={projectId} onBack={() => setStep(3)} />
        )}
      </main>
    </div>
  );
}

function EditorNav({ projectId }: { projectId: Id<"projects"> }) {
  const project = useQuery(api.projects.get, { id: projectId });
  const updateProject = useMutation(api.projects.update);
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");

  return (
    <header className="bg-surface-0/70 backdrop-blur-2xl border-b border-border-subtle sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-text-secondary hover:text-text-primary hover:bg-white/4 rounded-lg p-1.5 transition-all active:scale-[0.98] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (title.trim()) {
                  void updateProject({ id: projectId, title: title.trim() });
                }
                setEditing(false);
              }}
              className="flex items-center gap-2"
            >
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={() => {
                  if (title.trim()) {
                    void updateProject({ id: projectId, title: title.trim() });
                  }
                  setEditing(false);
                }}
                className="bg-white/5 border border-white/10 focus:border-violet-500/40 rounded-lg px-3 py-1 text-text-primary text-sm outline-none transition-colors"
              />
            </form>
          ) : (
            <button
              onClick={() => {
                setTitle(project?.title ?? "");
                setEditing(true);
              }}
              className="text-text-primary font-medium hover:text-accent transition-colors cursor-pointer"
            >
              {project?.title ?? "Loading..."}
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-white/4 border border-white/6 text-text-tertiary text-[11px] tracking-wider uppercase font-medium px-3 py-1 rounded-full">
            {project?.status === "draft"
              ? "Draft"
              : project?.status === "rendering"
                ? "Rendering..."
                : "Complete"}
          </span>
        </div>
      </div>
    </header>
  );
}

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="border-b border-border-subtle bg-surface-0">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = s.id === currentStep;
            const isCompleted = s.id < currentStep;
            return (
              <div key={s.id} className="flex items-center">
                {i > 0 && (
                  <div
                    className={`w-8 sm:w-12 h-px mx-1 transition-colors ${isCompleted ? "bg-violet-500/50" : "bg-white/6"}`}
                  />
                )}
                <div
                  className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "text-white"
                      : isCompleted
                        ? "text-violet-400"
                        : "text-text-tertiary"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline">{s.label}</span>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500 rounded-full" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepUpload({
  projectId,
  onNext,
}: {
  projectId: Id<"projects">;
  onNext: () => void;
}) {
  const screenshots = useQuery(api.screenshots.list, { projectId });
  const generateUploadUrl = useMutation(api.screenshots.generateUploadUrl);
  const saveScreenshot = useMutation(api.screenshots.save);
  const removeScreenshot = useMutation(api.screenshots.remove);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (files: FileList) => {
      setUploading(true);
      try {
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          if (!file.type.startsWith("image/")) continue;

          const uploadUrl = await generateUploadUrl();
          const result = await fetch(uploadUrl, {
            method: "POST",
            headers: { "Content-Type": file.type },
            body: file,
          });
          const { storageId } = await result.json();
          await saveScreenshot({
            projectId,
            storageId,
            order: (screenshots?.length ?? 0) + i,
            caption: "",
          });
        }
      } finally {
        setUploading(false);
      }
    },
    [generateUploadUrl, saveScreenshot, projectId, screenshots?.length],
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-text-primary tracking-tight">Upload Screenshots</h2>
        <p className="text-text-secondary mt-1.5 text-[15px] leading-relaxed">
          Drag and drop 3-5 screenshots of your app. These will become the
          scenes of your promo video.
        </p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length > 0) {
            void handleFiles(e.dataTransfer.files);
          }
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`border border-dashed rounded-2xl p-14 text-center cursor-pointer transition-all duration-300 ${
          dragOver
            ? "border-violet-500/50 bg-violet-500/6"
            : "bg-white/2 border-white/10 hover:border-violet-500/30 hover:bg-violet-500/3"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) {
              void handleFiles(e.target.files);
            }
          }}
        />
        {uploading ? (
          <Loader2 className="w-10 h-10 text-violet-500 animate-spin mx-auto" />
        ) : (
          <Upload className="w-10 h-10 text-text-tertiary mx-auto animate-[float_3s_ease-in-out_infinite]" />
        )}
        <p className="text-text-primary font-medium mt-4">
          {uploading
            ? "Uploading..."
            : "Drop screenshots here or click to browse"}
        </p>
        <p className="text-text-tertiary text-sm mt-1.5">PNG, JPG up to 10MB each</p>
      </div>

      {screenshots && screenshots.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {screenshots.map((ss, i) => (
            <ScreenshotThumbnail
              key={ss._id}
              screenshot={ss}
              index={i}
              onRemove={() => void removeScreenshot({ id: ss._id })}
            />
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={onNext}
          disabled={!screenshots || screenshots.length < 1}
          className="flex items-center gap-2 bg-white text-zinc-950 font-semibold px-7 py-2.5 rounded-full transition-all active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer hover:bg-zinc-100"
        >
          Next: Storyboard
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ScreenshotThumbnail({
  screenshot,
  index,
  onRemove,
}: {
  screenshot: { _id: string; storageId: string };
  index: number;
  onRemove: () => void;
}) {
  const url = useQuery(api.screenshots.getUrl, {
    storageId: screenshot.storageId as Id<"_storage">,
  });

  return (
    <div className="aspect-video bg-white/3 rounded-2xl border border-white/8 overflow-hidden relative group shadow-2xl transition-all duration-700 hover:shadow-violet-500/5">
      <div className="aspect-video bg-surface-2 flex items-center justify-center">
        {url ? (
          <img
            src={url}
            alt={`Screenshot ${index + 1}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <Loader2 className="w-5 h-5 text-text-tertiary animate-spin" />
        )}
      </div>
      <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-2 py-0.5 rounded-md">
        {index + 1}
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="absolute top-2 right-2 p-1 rounded-md bg-black/60 backdrop-blur-sm hover:bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-all active:scale-[0.98] cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function StepStoryboard({
  projectId,
  onNext,
  onBack,
}: {
  projectId: Id<"projects">;
  onNext: () => void;
  onBack: () => void;
}) {
  const screenshots = useQuery(api.screenshots.list, { projectId });
  const updateScreenshot = useMutation(api.screenshots.update);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!screenshots || screenshots.length === 0) {
    return (
      <div className="text-center py-20 text-text-secondary">
        No screenshots uploaded yet. Go back to upload some.
      </div>
    );
  }

  const active = screenshots[activeIndex];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-text-primary tracking-tight">Storyboard</h2>
        <p className="text-text-secondary mt-1.5 text-[15px] leading-relaxed">
          For each screenshot, add a caption and click where you want the cursor
          animation to go.
        </p>
      </div>

      {/* Screenshot selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {screenshots.map((ss, i) => (
          <ScreenshotTab
            key={ss._id}
            screenshot={ss}
            index={i}
            isActive={i === activeIndex}
            onClick={() => setActiveIndex(i)}
          />
        ))}
      </div>

      {/* Active screenshot editor */}
      {active && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScreenshotCanvas
            screenshot={active}
            onCursorPlace={(x, y) => {
              void updateScreenshot({
                id: active._id as Id<"screenshots">,
                cursorX: x,
                cursorY: y,
              });
            }}
          />
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-text-tertiary tracking-widest uppercase mb-2.5">
                Caption Text
              </label>
              <input
                value={active.caption}
                onChange={(e) =>
                  void updateScreenshot({
                    id: active._id as Id<"screenshots">,
                    caption: e.target.value,
                  })
                }
                placeholder='e.g. "Connect your database"'
                className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all"
              />
              <p className="text-xs text-text-tertiary mt-2">
                This text will pop up during this scene in the video.
              </p>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <MousePointer2 className="w-4 h-4 text-violet-400" />
                <span className="text-sm font-medium text-text-primary">
                  Cursor Position
                </span>
              </div>
              {active.cursorX !== undefined && active.cursorY !== undefined ? (
                <p className="text-sm text-text-secondary">
                  Cursor set at ({Math.round(active.cursorX)}%,{" "}
                  {Math.round(active.cursorY)}%)
                </p>
              ) : (
                <p className="text-sm text-text-tertiary">
                  Click on the screenshot to place the cursor animation
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary hover:bg-white/4 font-medium px-4 py-2.5 rounded-lg transition-all active:scale-[0.98] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={onNext}
          className="flex items-center gap-2 bg-white text-zinc-950 font-semibold px-7 py-2.5 rounded-full transition-all active:scale-[0.98] cursor-pointer hover:bg-zinc-100"
        >
          Next: Styling
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ScreenshotTab({
  screenshot,
  index,
  isActive,
  onClick,
}: {
  screenshot: { _id: string; storageId: string; caption: string };
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const url = useQuery(api.screenshots.getUrl, {
    storageId: screenshot.storageId as Id<"_storage">,
  });

  return (
    <button
      onClick={onClick}
      className={`shrink-0 w-24 rounded-xl overflow-hidden border transition-all cursor-pointer ${
        isActive
          ? "border-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.15)]"
          : "border-border-subtle hover:border-border-hover"
      }`}
    >
      <div className="aspect-video bg-surface-2">
        {url && (
          <img
            src={url}
            alt={`Screenshot ${index + 1}`}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="px-2 py-1 bg-surface-1 text-xs text-text-secondary truncate">
        {screenshot.caption || `Scene ${index + 1}`}
      </div>
    </button>
  );
}

function ScreenshotCanvas({
  screenshot,
  onCursorPlace,
}: {
  screenshot: {
    _id: string;
    storageId: string;
    cursorX?: number;
    cursorY?: number;
  };
  onCursorPlace: (x: number, y: number) => void;
}) {
  const url = useQuery(api.screenshots.getUrl, {
    storageId: screenshot.storageId as Id<"_storage">,
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    onCursorPlace(x, y);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className="relative rounded-xl overflow-hidden border border-border-subtle bg-surface-2 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] cursor-crosshair"
    >
      {url ? (
        <img
          src={url}
          alt="Screenshot"
          className="w-full h-auto"
          draggable={false}
        />
      ) : (
        <div className="aspect-video flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-text-tertiary animate-spin" />
        </div>
      )}
      {screenshot.cursorX !== undefined && screenshot.cursorY !== undefined && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: `${screenshot.cursorX}%`,
            top: `${screenshot.cursorY}%`,
            transform: "translate(-2px, -2px)",
          }}
        >
          <MousePointer2 className="w-6 h-6 text-violet-400 drop-shadow-lg" />
          <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-violet-400/30 animate-ping" />
        </div>
      )}
    </div>
  );
}

function StepStyle({
  projectId,
  onNext,
  onBack,
}: {
  projectId: Id<"projects">;
  onNext: () => void;
  onBack: () => void;
}) {
  const project = useQuery(api.projects.get, { id: projectId });
  const updateProject = useMutation(api.projects.update);

  if (!project) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-violet-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-semibold text-text-primary tracking-tight">Styling</h2>
        <p className="text-text-secondary mt-1.5 text-[15px] leading-relaxed">
          Customize the look and feel of your promo video.
        </p>
      </div>

      {/* Project Title / Branding */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Project Branding
        </h3>
        <input
          value={project.title}
          onChange={(e) =>
            void updateProject({ id: projectId, title: e.target.value })
          }
          className="w-full max-w-md bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all font-semibold text-lg"
          placeholder="Enter project name..."
        />
        <p className="text-xs text-text-tertiary mt-2">
          This title will appear in the high-end cinematic intro.
        </p>
      </div>

      {/* Background */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Background
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {BACKGROUNDS.map((bg) => {
            const isSelected = project.background === bg.id;
            return (
              <button
                key={bg.id}
                onClick={() =>
                  void updateProject({ id: projectId, background: bg.id })
                }
                className={`relative rounded-xl overflow-hidden border transition-all cursor-pointer ${
                  isSelected
                    ? "ring-2 ring-violet-500 ring-offset-2 ring-offset-surface-0 border-transparent"
                    : "border-border-subtle hover:border-border-hover"
                }`}
              >
                <div
                  className={`h-16 bg-linear-to-br ${bg.colors} flex items-center justify-center`}
                >
                  {isSelected && (
                    <div className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </div>
                <div className="px-2 py-1.5 bg-surface-1 text-xs text-text-secondary text-center">
                  {bg.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Device Frame */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Device Frame
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DEVICE_FRAMES.map((frame) => {
            const Icon = frame.icon;
            const isSelected = project.deviceFrame === frame.id;
            return (
              <button
                key={frame.id}
                onClick={() =>
                  void updateProject({
                    id: projectId,
                    deviceFrame: frame.id,
                  })
                }
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${
                  isSelected
                    ? "bg-violet-500/8 border-violet-500/25 text-violet-300"
                    : "glass text-text-secondary hover:text-text-primary hover:border-border-hover"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{frame.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Format
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {ASPECT_RATIOS.map((ratio) => {
            const Icon = ratio.icon;
            const isSelected = (project.aspectRatio ?? "16:9") === ratio.id;
            return (
              <button
                key={ratio.id}
                onClick={() =>
                  void updateProject({
                    id: projectId,
                    aspectRatio: ratio.id as "16:9" | "9:16" | "1:1",
                  })
                }
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${
                  isSelected
                    ? "bg-violet-500/8 border-violet-500/25 text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.1)]"
                    : "glass text-text-secondary hover:text-text-primary hover:border-border-hover"
                }`}
              >
                <div className={`p-2 rounded-lg ${isSelected ? "bg-violet-500/20" : "bg-white/3"}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold">{ratio.label}</div>
                  <div className="text-[10px] opacity-60 tracking-wider font-medium">{ratio.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Caption Style */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Typography Style
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CAPTION_STYLES.map((style) => {
            const isSelected = (project.captionStyle ?? "glass") === style.id;
            return (
              <button
                key={style.id}
                onClick={() =>
                  void updateProject({ id: projectId, captionStyle: style.id })
                }
                className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                  project.captionStyle === style.id
                    ? "bg-violet-500/6 border-violet-500/30 ring-1 ring-violet-500/20"
                    : "bg-white/3 border-white/8 hover:bg-white/5"
                }`}
              >
                <div
                  className={`text-sm font-semibold mb-1 ${
                    isSelected ? "text-violet-300" : "text-text-primary"
                  }`}
                >
                  {style.label}
                </div>
                <div className="text-[11px] text-text-tertiary leading-tight">
                  {style.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Motion Style */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Motion Physics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MOTION_STYLES.map((style) => {
            const isSelected = (project.motionStyle ?? "smooth") === style.id;
            return (
              <button
                key={style.id}
                onClick={() =>
                  void updateProject({ id: projectId, motionStyle: style.id })
                }
                className={`text-left p-4 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${
                  isSelected
                    ? "bg-emerald-500/8 border-emerald-500/25 ring-1 ring-emerald-500/20"
                    : "glass hover:border-border-hover"
                }`}
              >
                <div
                  className={`text-sm font-semibold mb-1 ${
                    isSelected ? "text-emerald-400" : "text-text-primary"
                  }`}
                >
                  {style.label}
                </div>
                <div className="text-[11px] text-text-tertiary leading-tight">
                  {style.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Audio Track */}
      <div>
        <h3 className="text-xs font-medium text-text-tertiary tracking-widest uppercase mb-4">
          Audio Track
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AUDIO_TRACKS.map((track) => {
            const isSelected = (project.audioTrack ?? "none") === track.id;
            return (
              <button
                key={track.id}
                onClick={() =>
                  void updateProject({
                    id: projectId,
                    audioTrack: track.id,
                  })
                }
                className={`flex items-center justify-between p-4 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${
                  isSelected
                    ? "bg-violet-500/6 border-violet-500/20"
                    : "glass hover:border-border-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Music
                    className={`w-4 h-4 ${
                      isSelected
                        ? "text-violet-400"
                        : "text-text-tertiary"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      isSelected
                        ? "text-violet-300"
                        : "text-text-secondary"
                    }`}
                  >
                    {track.label}
                  </span>
                </div>
                <span className="text-xs text-text-tertiary">{track.duration}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary hover:bg-white/4 font-medium px-4 py-2.5 rounded-lg transition-all active:scale-[0.98] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={onNext}
          className="flex items-center gap-2 bg-white text-zinc-950 font-semibold px-7 py-2.5 rounded-full transition-all active:scale-[0.98] cursor-pointer hover:bg-zinc-100"
        >
          Next: Preview
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function StepPreview({
  projectId,
  onBack,
}: {
  projectId: Id<"projects">;
  onBack: () => void;
}) {
  const project = useQuery(api.projects.get, { id: projectId });
  const screenshots = useQuery(api.screenshots.list, { projectId });
  const [rendering, setRendering] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!project || !screenshots) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-violet-500 animate-spin" />
      </div>
    );
  }

  const handleExport = async (resolution: "720p" | "1080p", withWatermark: boolean) => {
    setRendering(resolution);
    setError(null);
    try {
      // Collect scene URLs from the PreviewPlayer's resolved data
      // We need to resolve URLs here as well for the render API
      const scenePromises = screenshots.map(async (ss) => {
        const resp = await fetch(
          `/api/screenshot-url?storageId=${ss.storageId}`,
        );
        const data = await resp.json();
        return {
          screenshotUrl: data.url,
          caption: ss.caption,
          cursorX: ss.cursorX,
          cursorY: ss.cursorY,
          zoomX: ss.zoomX,
          zoomY: ss.zoomY,
        };
      });
      const scenes = await Promise.all(scenePromises);
      
      const response = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenes,
          background: project.background,
          deviceFrame: project.deviceFrame,
          watermark: withWatermark,
          resolution,
          audioTrack: project.audioTrack,
          aspectRatio: project.aspectRatio,
          title: project.title,
          captionStyle: project.captionStyle,
          motionStyle: project.motionStyle,
        }),
      });

      if (!response.ok) {
        throw new Error("Rendering failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${project.title.replace(/\s+/g, "-").toLowerCase()}-promo.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError("Export failed. Please try again.");
      console.error(err);
    } finally {
      setRendering(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-text-primary tracking-tight">Preview & Export</h2>
        <p className="text-text-secondary mt-1.5 text-[15px] leading-relaxed">
          Preview your video and export when ready. Use the player controls to
          scrub through your video.
        </p>
      </div>

      {/* Remotion Player Preview */}
      <PreviewPlayer
        screenshots={screenshots}
        background={project.background}
        deviceFrame={project.deviceFrame}
        title={project.title}
        captionStyle={project.captionStyle}
        motionStyle={project.motionStyle}
      />

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Export options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold text-text-primary mb-1">Free Export</h3>
          <p className="text-sm text-text-secondary mb-5">
            720p with LaunchReel watermark
          </p>
          <button
            onClick={() => void handleExport("720p", true)}
            disabled={rendering !== null}
            className="w-full flex items-center justify-center gap-2 bg-white/6 hover:bg-white/10 text-white font-medium py-2.5 rounded-xl transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {rendering === "720p" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {rendering === "720p" ? "Rendering..." : "Export 720p"}
          </button>
        </div>
        <div className="bg-violet-500/4 border border-violet-500/15 rounded-2xl p-6 relative">
          <div className="absolute -top-2.5 right-4 bg-linear-to-r from-violet-500 to-fuchsia-500 text-white text-[10px] font-semibold tracking-wider uppercase px-3 py-0.5 rounded-full">
            PRO
          </div>
          <h3 className="font-semibold text-text-primary mb-1">4K Export</h3>
          <p className="text-sm text-text-secondary mb-5">
            No watermark, full resolution
          </p>
          <button
            onClick={() => void handleExport("1080p", false)}
            disabled={rendering !== null}
            className="w-full flex items-center justify-center gap-2 bg-white text-zinc-950 font-semibold py-2.5 rounded-xl transition-all hover:bg-zinc-100 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {rendering === "1080p" ? (
              <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {rendering === "1080p" ? "Rendering..." : "Export 4K — $9"}
          </button>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary hover:bg-white/4 font-medium px-4 py-2.5 rounded-lg transition-all active:scale-[0.98] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>
    </div>
  );
}

function PreviewPlayer({
  screenshots,
  background,
  deviceFrame,
  title,
  captionStyle,
  motionStyle,
}: {
  screenshots: Array<{
    _id: string;
    storageId: string;
    caption: string;
    cursorX?: number;
    cursorY?: number;
    zoomX?: number;
    zoomY?: number;
  }>;
  background: string;
  deviceFrame: string;
  title: string;
  captionStyle?: string;
  motionStyle?: string;
}) {
  // Resolve screenshot URLs
  const screenshotUrls = screenshots.map((ss) => ({
    ...ss,
    url: useQuery(api.screenshots.getUrl, {
      storageId: ss.storageId as Id<"_storage">,
    }),
  }));

  const allLoaded = screenshotUrls.every((ss) => ss.url !== undefined && ss.url !== null);

  if (!allLoaded) {
    return (
      <div className="aspect-video bg-white/3 animate-pulse rounded-2xl flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  const scenes: SceneData[] = screenshotUrls.map((ss) => ({
    screenshotUrl: ss.url!,
    caption: ss.caption,
    cursorX: ss.cursorX,
    cursorY: ss.cursorY,
    zoomX: ss.zoomX,
    zoomY: ss.zoomY,
  }));

  return (
    <div className="rounded-2xl ring-1 ring-white/6 shadow-[0_16px_70px_rgba(0,0,0,0.4)] overflow-hidden">
      <VideoPreview
        scenes={scenes}
        background={background}
        deviceFrame={deviceFrame}
        watermark={true}
        title={title}
        captionStyle={captionStyle}
        motionStyle={motionStyle}
      />
    </div>
  );
}

