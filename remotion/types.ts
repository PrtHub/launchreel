export interface SceneData {
  screenshotUrl: string;
  caption: string;
  cursorX?: number;
  cursorY?: number;
  zoomX?: number;
  zoomY?: number;
}

export interface PromoVideoProps {
  scenes: SceneData[];
  background: string;
  deviceFrame: string;
  audioTrack?: string;
  aspectRatio?: "16:9" | "9:16" | "1:1";
  watermark: boolean;
  title?: string;
  captionStyle?: string;
  motionStyle?: string;
}

export const SCENE_DURATION_FRAMES = 90; // 3 seconds per scene at 30fps
export const TRANSITION_DURATION_FRAMES = 15; // 0.5 second transition
export const FPS = 30;

export const GRADIENTS: Record<string, { from: string; to: string }> = {
  "purple-gradient": { from: "#9333ea", to: "#4f46e5" },
  "blue-gradient": { from: "#2563eb", to: "#06b6d4" },
  "green-gradient": { from: "#16a34a", to: "#10b981" },
  "orange-gradient": { from: "#ea580c", to: "#dc2626" },
  "pink-gradient": { from: "#db2777", to: "#e11d48" },
  "dark-gradient": { from: "#27272a", to: "#18181b" },
};
