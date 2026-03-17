import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import type { SceneData } from "./types";
import { SCENE_DURATION_FRAMES } from "./types";
import { CursorAnimation } from "./CursorAnimation";
import { CaptionOverlay } from "./CaptionOverlay";

export function Scene({
  scene,
  deviceFrame,
}: {
  scene: SceneData;
  deviceFrame: string;
}) {
  const frame = useCurrentFrame();

  // Smart zoom: if zoomX/zoomY are set, zoom into that point
  const hasZoom = scene.zoomX !== undefined && scene.zoomY !== undefined;

  const zoomScale = hasZoom
    ? interpolate(frame, [30, SCENE_DURATION_FRAMES - 10], [1, 1.35], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      })
    : interpolate(frame, [0, SCENE_DURATION_FRAMES], [1, 1.05], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });

  const zoomOriginX = hasZoom ? `${scene.zoomX}%` : "50%";
  const zoomOriginY = hasZoom ? `${scene.zoomY}%` : "50%";

  // Fade in
  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Screenshot with zoom */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          opacity,
        }}
      >
        <Img
          src={scene.screenshotUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoomScale})`,
            transformOrigin: `${zoomOriginX} ${zoomOriginY}`,
          }}
        />

        {/* Cursor animation */}
        {scene.cursorX !== undefined && scene.cursorY !== undefined && (
          <CursorAnimation
            targetX={scene.cursorX}
            targetY={scene.cursorY}
            startFrame={0}
          />
        )}

        {/* Caption */}
        <CaptionOverlay text={scene.caption} startFrame={0} />
      </div>
    </AbsoluteFill>
  );
}
