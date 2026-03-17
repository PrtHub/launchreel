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
  captionStyle = "glass",
}: {
  scene: SceneData;
  deviceFrame: string;
  captionStyle?: string;
}) {
  const frame = useCurrentFrame();
  // Zoom removed as requested — static 1x scale
  const zoomScale = 1;
  const rotateX = 0;
  const rotateY = 0;
  const kbPanX = 0;
  const kbPanY = 0;
  const zoomOriginX = "50%";
  const zoomOriginY = "50%";

  // Crisp fade-in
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
        background: "#000",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          opacity,
          perspective: "1000px",
        }}
      >
        <Img
          src={scene.screenshotUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoomScale}) translate(${kbPanX}%, ${kbPanY}%) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            transformOrigin: `${zoomOriginX} ${zoomOriginY}`,
          }}
        />

        {scene.cursorX !== undefined && scene.cursorY !== undefined && (
          <CursorAnimation
            targetX={scene.cursorX}
            targetY={scene.cursorY}
            startFrame={0}
          />
        )}

        <CaptionOverlay text={scene.caption} startFrame={0} style={captionStyle} />
      </div>
    </AbsoluteFill>
  );
}
