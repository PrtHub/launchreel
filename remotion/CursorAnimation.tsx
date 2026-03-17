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

  // V2 Organic Movement: fast entrance, slow settle
  const moveProgress = interpolate(relativeFrame, [6, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.8, 0.2, 1), // "Human-like" snap
  });

  const opacity = interpolate(relativeFrame, [6, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clickStart = 42;

  // Hover elevation: tiny scale-up just before clicking to simulate "intent"
  const hoverScale = interpolate(
    relativeFrame,
    [32, 40, 42],
    [1, 1.12, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  // Impact: deeper squash on click
  const cursorScale = interpolate(
    relativeFrame,
    [clickStart, clickStart + 3, clickStart + 15],
    [1, 0.78, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Ripple 1 — sharp inner core
  const r1Opacity = interpolate(
    relativeFrame,
    [clickStart, clickStart + 2, clickStart + 18],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const r1Scale = interpolate(
    relativeFrame,
    [clickStart, clickStart + 18],
    [0.1, 2.5],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Ripple 2 — medium outer ring
  const r2Opacity = interpolate(
    relativeFrame,
    [clickStart + 4, clickStart + 35],
    [0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const r2Scale = interpolate(
    relativeFrame,
    [clickStart + 4, clickStart + 35],
    [0.1, 4.5],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Ripple 3 — huge ambient bloom
  const r3Opacity = interpolate(
    relativeFrame,
    [clickStart, clickStart + 6, clickStart + 45],
    [0, 0.15, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const r3Scale = interpolate(
    relativeFrame,
    [clickStart, clickStart + 45],
    [0.1, 8.5],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  // Start position: further away for more dramatic movement
  const startX = targetX > 50 ? targetX - 45 : targetX + 45;
  const startY = targetY + 35;
  const currentX = interpolate(moveProgress, [0, 1], [startX, targetX]);
  const currentY = interpolate(moveProgress, [0, 1], [startY, targetY]);

  if (relativeFrame < 6) return null;

  return (
    <>
      {/* Ripples at click target */}
      {relativeFrame >= clickStart && (
        <>
          {/* Ambient Bloom */}
          <div
            style={{
              position: "absolute",
              left: `${targetX}%`,
              top: `${targetY}%`,
              transform: `translate(-50%, -50%) scale(${r3Scale})`,
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "rgba(167,139,250,0.5)",
              filter: "blur(25px)",
              opacity: r3Opacity,
              zIndex: 17,
            }}
          />
          {/* Core Ripple */}
          <div
            style={{
              position: "absolute",
              left: `${targetX}%`,
              top: `${targetY}%`,
              transform: `translate(-50%, -50%) scale(${r1Scale})`,
              width: 30,
              height: 30,
              borderRadius: "50%",
              border: "3px solid #fff",
              boxShadow: "0 0 15px #a78bfa",
              opacity: r1Opacity,
              zIndex: 19,
            }}
          />
          {/* Outer Wave */}
          <div
            style={{
              position: "absolute",
              left: `${targetX}%`,
              top: `${targetY}%`,
              transform: `translate(-50%, -50%) scale(${r2Scale})`,
              width: 30,
              height: 30,
              borderRadius: "50%",
              border: "1.5px solid rgba(167,139,250,0.6)",
              opacity: r2Opacity,
              zIndex: 18,
            }}
          />
        </>
      )}

      {/* Cursor */}
      <div
        style={{
          position: "absolute",
          left: `${currentX}%`,
          top: `${currentY}%`,
          opacity,
          zIndex: 20,
          transform: `translate(-2px, -2px) scale(${cursorScale * hoverScale})`,
          transformOrigin: "4px 2px",
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.7))",
        }}
      >
        <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
          <path
            d="M4 2L19 11.5L12 13.5L9.5 21L4 2Z"
            fill="white"
            stroke="black"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
