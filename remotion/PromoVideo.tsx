import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import type { PromoVideoProps } from "./types";
import {
  FPS,
  SCENE_DURATION_FRAMES,
  TRANSITION_DURATION_FRAMES,
  GRADIENTS,
} from "./types";
import { DeviceFrame } from "./DeviceFrame";
import { Scene } from "./Scene";
import { Watermark } from "./Watermark";

export function PromoVideo({
  scenes,
  background,
  deviceFrame,
  watermark,
}: PromoVideoProps) {
  const gradient = GRADIENTS[background] ?? GRADIENTS["purple-gradient"];

  const effectiveDuration =
    SCENE_DURATION_FRAMES - TRANSITION_DURATION_FRAMES;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
      }}
    >
      {/* Background animated particles/glow */}
      <BackgroundGlow gradient={gradient} />

      {/* Device frame + scenes */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        <DeviceFrame frame={deviceFrame}>
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: deviceFrame === "iphone" ? "9/19.5" : "16/10",
              overflow: "hidden",
              background: "#09090b",
            }}
          >
            {scenes.map((scene, i) => (
              <Sequence
                key={i}
                from={i * effectiveDuration}
                durationInFrames={SCENE_DURATION_FRAMES}
              >
                <SceneWithTransition
                  scene={scene}
                  deviceFrame={deviceFrame}
                  index={i}
                  totalScenes={scenes.length}
                />
              </Sequence>
            ))}
          </div>
        </DeviceFrame>
      </AbsoluteFill>

      {/* Watermark */}
      {watermark && <Watermark />}
    </AbsoluteFill>
  );
}

function SceneWithTransition({
  scene,
  deviceFrame,
  index,
  totalScenes,
}: {
  scene: PromoVideoProps["scenes"][0];
  deviceFrame: string;
  index: number;
  totalScenes: number;
}) {
  const frame = useCurrentFrame();

  // Fade in at the start
  const fadeIn = interpolate(frame, [0, TRANSITION_DURATION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out at the end (except for last scene)
  const fadeOut =
    index < totalScenes - 1
      ? interpolate(
          frame,
          [
            SCENE_DURATION_FRAMES - TRANSITION_DURATION_FRAMES,
            SCENE_DURATION_FRAMES,
          ],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 1;

  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill style={{ opacity }}>
      <Scene scene={scene} deviceFrame={deviceFrame} />
    </AbsoluteFill>
  );
}

function BackgroundGlow({
  gradient,
}: {
  gradient: { from: string; to: string };
}) {
  const frame = useCurrentFrame();

  const x = interpolate(frame, [0, 150, 300], [30, 70, 30], {
    extrapolateRight: "extend",
  });
  const y = interpolate(frame, [0, 100, 200, 300], [20, 60, 30, 20], {
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          width: "50%",
          height: "50%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${gradient.from}33, transparent)`,
          left: `${x}%`,
          top: `${y}%`,
          transform: "translate(-50%, -50%)",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "40%",
          height: "40%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${gradient.to}22, transparent)`,
          left: `${100 - x}%`,
          top: `${100 - y}%`,
          transform: "translate(-50%, -50%)",
          filter: "blur(60px)",
        }}
      />
    </AbsoluteFill>
  );
}

export function calculateDuration(sceneCount: number): number {
  if (sceneCount === 0) return FPS * 3;
  const effectiveDuration =
    SCENE_DURATION_FRAMES - TRANSITION_DURATION_FRAMES;
  return effectiveDuration * sceneCount + TRANSITION_DURATION_FRAMES;
}

