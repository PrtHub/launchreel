import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

export function CursorAnimation({
  targetX,
  targetY,
  startFrame,
}: {
  targetX: number;
  targetY: number;
  startFrame: number;
}) {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  // Cursor enters from bottom-right, moves to target
  const moveProgress = interpolate(relativeFrame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Cursor opacity (fade in)
  const opacity = interpolate(relativeFrame, [8, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Click ripple at target
  const clickStart = 42;
  const rippleOpacity = interpolate(
    relativeFrame,
    [clickStart, clickStart + 5, clickStart + 20],
    [0, 0.6, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const rippleScale = interpolate(
    relativeFrame,
    [clickStart, clickStart + 20],
    [0.3, 2.5],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const startX = targetX + 30;
  const startY = targetY + 25;
  const currentX = interpolate(moveProgress, [0, 1], [startX, targetX]);
  const currentY = interpolate(moveProgress, [0, 1], [startY, targetY]);

  if (relativeFrame < 8) return null;

  return (
    <>
      {/* Cursor */}
      <div
        style={{
          position: "absolute",
          left: `${currentX}%`,
          top: `${currentY}%`,
          opacity,
          zIndex: 20,
          transform: "translate(-2px, -2px)",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M5 3l14 8-6.5 1.5L11 19z" />
        </svg>
      </div>

      {/* Click ripple */}
      {relativeFrame >= clickStart && (
        <div
          style={{
            position: "absolute",
            left: `${targetX}%`,
            top: `${targetY}%`,
            transform: `translate(-50%, -50%) scale(${rippleScale})`,
            width: 30,
            height: 30,
            borderRadius: "50%",
            border: "2px solid rgba(168, 85, 247, 0.8)",
            background: "rgba(168, 85, 247, 0.15)",
            opacity: rippleOpacity,
            zIndex: 19,
          }}
        />
      )}
    </>
  );
}
