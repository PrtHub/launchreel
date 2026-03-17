import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

export function CaptionOverlay({
  text,
  startFrame,
}: {
  text: string;
  startFrame: number;
}) {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  if (!text || relativeFrame < 20) return null;

  const opacity = interpolate(relativeFrame, [20, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(relativeFrame, [20, 35], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const scale = interpolate(relativeFrame, [20, 35], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: "8%",
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
        opacity,
        zIndex: 25,
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(12px)",
          color: "white",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 600,
          fontSize: 20,
          padding: "10px 28px",
          borderRadius: 50,
          whiteSpace: "nowrap",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
        }}
      >
        {text}
      </div>
    </div>
  );
}
