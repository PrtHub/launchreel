"use client";

import { Player } from "@remotion/player";
import { PromoVideo, calculateDuration } from "../remotion/PromoVideo";
import { FPS } from "../remotion/types";
import type { SceneData } from "../remotion/types";
import { Film } from "lucide-react";

interface VideoPreviewProps {
  scenes: SceneData[];
  background: string;
  deviceFrame: string;
  watermark: boolean;
  title?: string;
  captionStyle?: string;
  motionStyle?: string;
}

export function VideoPreview({
  scenes,
  background,
  deviceFrame,
  watermark,
  title,
  captionStyle,
  motionStyle,
}: VideoPreviewProps) {
  if (scenes.length === 0) {
    return (
      <div className="relative aspect-video rounded-2xl overflow-hidden glass flex flex-col items-center justify-center gap-3">
        <Film className="w-10 h-10 text-white/10" />
        <p className="text-text-tertiary text-sm">
          Upload screenshots to see your video come to life
        </p>
      </div>
    );
  }

  const durationInFrames = calculateDuration(scenes.length);

  return (
    <div className="relative">
      <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-[0_16px_70px_rgba(0,0,0,0.4)]">
        <Player
          component={PromoVideo}
          inputProps={{
            scenes,
            background,
            deviceFrame,
            watermark,
            title,
            captionStyle,
            motionStyle,
          }}
          durationInFrames={durationInFrames}
          fps={FPS}
          compositionWidth={1920}
          compositionHeight={1080}
          style={{
            width: "100%",
            aspectRatio: "16/9",
          }}
          controls
          autoPlay
          loop
        />
      </div>
      {/* Ambient glow beneath player */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-violet-500/5 blur-3xl rounded-full pointer-events-none" />
    </div>
  );
}
