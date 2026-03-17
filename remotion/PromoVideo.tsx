import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  Easing,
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
import { Audio, staticFile } from "remotion";

export function PromoVideo({
  scenes,
  background,
  deviceFrame,
  audioTrack,
  watermark,
  title = "Your Project",
  captionStyle = "glass",
  motionStyle = "smooth",
}: PromoVideoProps) {
  const frame = useCurrentFrame();
  const gradient = GRADIENTS[background] ?? GRADIENTS["purple-gradient"];
  
  const INTRO_DURATION = 60; // 2 seconds intro
  const effectiveDuration = SCENE_DURATION_FRAMES - TRANSITION_DURATION_FRAMES;
  
  const isIntro = frame < INTRO_DURATION;
  
  // V2 Entrance: dynamic spring + scaling — occurs after intro
  const entranceFrame = frame - INTRO_DURATION;
  const entranceEasing = motionStyle === "energetic" 
    ? Easing.bezier(0.34, 1.56, 0.64, 1) // Spring overshoot
    : motionStyle === "elegant"
    ? Easing.bezier(0.12, 0, 0.39, 0) // Luxurious slow expo
    : Easing.bezier(0.22, 1, 0.36, 1); // Standard smooth

  const entranceProgress = interpolate(entranceFrame, [0, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: entranceEasing,
  });
  
  const deviceY = interpolate(entranceProgress, [0, 1], [150, 0]);
  const deviceScale = interpolate(entranceProgress, [0, 1], [0.72, 1]);
  const deviceRotateX = interpolate(entranceProgress, [0, 1], [25, 0]);
  const deviceOpacity = interpolate(entranceFrame, [0, 24], [0, 1]);

  // V2 PERSISTENT 3D DRIFT: subtle breathing 3D rotation (always active)
  const driftRotateX = Math.sin(frame / 45) * 2;
  const driftRotateY = Math.cos(frame / 55) * 2.5;
  const driftTranslateY = Math.sin(frame / 60) * 10;

  return (
    <AbsoluteFill style={{ background: "#050508" }}>
      {/* V2 AUDIO SUPPORT */}
      {audioTrack && (
        <Audio
          src={
            audioTrack.startsWith("http")
              ? audioTrack
              : staticFile(`/audio/${audioTrack}.mp3`)
          }
          volume={0.8}
        />
      )}

      {/* Rich multi-orb animated background */}
      <RichBackground gradient={gradient} />

      {/* Bokeh / Particle Overlay for high-end texture */}
      <Particles gradient={gradient} />

      {/* Persistence light leak / bloom overlay */}
      <PersistentLightLeak />

      {/* Film grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
          opacity: 0.05,
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Intro Scene Sequence */}
      {isIntro && (
        <AbsoluteFill style={{ zIndex: 100 }}>
          <IntroScene title={title} gradient={gradient} />
        </AbsoluteFill>
      )}

      {/* Cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 85% 80% at 50% 50%, transparent 20%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

      {/* Device with V2 entrance + persistent 3D drift */}
      {!isIntro && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 80,
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              transform: `perspective(1800px) translateY(${deviceY + driftTranslateY}px) scale(${deviceScale}) rotateX(${deviceRotateX + driftRotateX}deg) rotateY(${driftRotateY}deg)`,
              opacity: deviceOpacity,
              willChange: "transform",
              filter: `drop-shadow(0 40px 80px rgba(0,0,0,0.8))`,
            }}
          >
            <DeviceFrame frame={deviceFrame}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: 
                    (deviceFrame === "iphone" || deviceFrame === "pixel") ? "9/19.5" : 
                    deviceFrame === "ipad" ? "4/3" : 
                    "16/10",
                  overflow: "hidden",
                  background: "#050507",
                }}
              >
                {scenes.map((scene, i) => (
                  <Sequence
                    key={i}
                    from={INTRO_DURATION + (i * effectiveDuration)}
                    durationInFrames={SCENE_DURATION_FRAMES}
                  >
                    <SceneWithTransition
                      scene={scene}
                      deviceFrame={deviceFrame}
                      index={i}
                      totalScenes={scenes.length}
                      captionStyle={captionStyle}
                      motionStyle={motionStyle}
                    />
                  </Sequence>
                ))}

                {/* Screen glare sweep on entrance */}
                <Sequence from={INTRO_DURATION}>
                    <GlareSweep />
                </Sequence>
              </div>
            </DeviceFrame>
          </div>
        </AbsoluteFill>
      )}

      {/* Scene progress indicators */}
      {!isIntro && scenes.length > 1 && (
        <SceneProgressDots
          sceneCount={scenes.length}
          effectiveDuration={effectiveDuration}
          startFrame={INTRO_DURATION}
        />
      )}

      {watermark && (
        <Watermark />
      )}
    </AbsoluteFill>
  );
}

function IntroScene({ 
  title, 
  gradient,
}: { 
  title: string; 
  gradient: any;
}) {
  const frame = useCurrentFrame();
  
  const opacity = interpolate(frame, [0, 15, 45, 60], [0, 1, 1, 0]);
  const scale = interpolate(frame, [0, 60], [0.95, 1.05]);
  const blur = interpolate(frame, [0, 15, 45, 60], [10, 0, 0, 10]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        opacity,
        transform: `scale(${scale})`,
        filter: blur > 0 ? `blur(${blur}px)` : "none",
        textAlign: "center",
        padding: "0 40px",
      }}
    >
      <div 
        style={{
          fontSize: 72,
          fontWeight: 900,
          color: "#fff",
          letterSpacing: "-0.04em",
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
          textShadow: `0 0 40px ${gradient.from}66`,
          lineHeight: 1.1,
          maxWidth: 900,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 20,
          fontSize: 22,
          fontWeight: 500,
          color: "rgba(255,255,255,0.4)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Mono", monospace',
        }}
      >
        Presents
      </div>
      {/* Radiant glow spike */}
      <div
        style={{
          position: "absolute",
          width: 2,
          height: 300,
          background: `linear-gradient(transparent, ${gradient.from}, transparent)`,
          opacity: 0.3 * opacity,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%) rotate(45deg)",
        }}
      />
    </div>
  );
}

function Particles({ gradient }: { gradient: any }) {
  const frame = useCurrentFrame();
  
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 1 }}>
      {Array.from({ length: 40 }).map((_, i) => {
        const seed = i * 111;
        const size = (seed % 6) + 2;
        const speed = (seed % 3) + 0.3;
        const x = (seed % 100) + Math.sin(frame / (60 / speed)) * 2;
        const y = ((seed + frame * speed) % 110) - 5;
        const opacity = interpolate(y, [-5, 20, 80, 105], [0, 0.4, 0.4, 0]);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: "50%",
              background: i % 2 === 0 ? "#fff" : gradient.from,
              opacity,
              filter: `blur(${size / 2}px)`,
              boxShadow: `0 0 10px ${gradient.from}44`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/*  SceneWithTransition – slide + fade                                  */
/* ------------------------------------------------------------------ */

function SceneWithTransition({
  scene,
  deviceFrame,
  index,
  totalScenes,
  captionStyle,
  motionStyle,
}: {
  scene: any;
  deviceFrame: string;
  index: number;
  totalScenes: number;
  captionStyle?: string;
  motionStyle?: string;
}) {
  const frame = useCurrentFrame();

  const transitionEasing = motionStyle === "energetic"
    ? Easing.bezier(0.68, -0.6, 0.32, 1.6) // Snappy with overshoot
    : motionStyle === "elegant"
    ? Easing.bezier(0.12, 0, 0.39, 0) // Slow lux
    : Easing.bezier(0.33, 1, 0.68, 1); // Standard

  // V2 Transition: Motion blur + Scale + Slide
  const springProgress = interpolate(frame, [0, TRANSITION_DURATION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: transitionEasing,
  });

  const fadeOutProgress =
    index < totalScenes - 1
      ? interpolate(
          frame,
          [
            SCENE_DURATION_FRAMES - TRANSITION_DURATION_FRAMES,
            SCENE_DURATION_FRAMES,
          ],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.32, 0, 0.67, 0),
          }
        )
      : 0;

  const opacity = interpolate(springProgress, [0, 1], [0, 1]) * (1 - fadeOutProgress);

  // Scale pulse on transition
  const springScale = interpolate(springProgress, [0, 0.4, 1], [0.94, 1.02, 1]);
  const exitScale = interpolate(fadeOutProgress, [0, 1], [1, 0.95]);

  // Slide in from right
  const slideIn = (1 - springProgress) * 60;
  const slideOut = fadeOutProgress * -60;

  // Simulate motion blur during fast movement
  const blur = interpolate(
    Math.max(
      interpolate(frame, [0, 8], [1, 0], { extrapolateRight: "clamp" }),
      interpolate(
        frame,
        [SCENE_DURATION_FRAMES - 8, SCENE_DURATION_FRAMES],
        [0, 1],
        { extrapolateLeft: "clamp" }
      )
    ),
    [0, 1],
    [0, 4]
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateX(${slideIn + slideOut}px) scale(${springScale * exitScale})`,
        filter: blur > 0 ? `blur(${blur}px)` : "none",
      }}
    >
      <Scene scene={scene} deviceFrame={deviceFrame} captionStyle={captionStyle} />
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/*  GlareSweep – light streak across the screen on entrance            */
/* ------------------------------------------------------------------ */

function GlareSweep() {
  const frame = useCurrentFrame();

  const glareX = interpolate(frame, [0, 40], [-35, 135], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const glareOpacity = interpolate(frame, [0, 6, 34, 40], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(108deg, transparent ${glareX - 22}%, rgba(255,255,255,0.06) ${glareX}%, rgba(255,255,255,0.1) ${glareX + 7}%, rgba(255,255,255,0.06) ${glareX + 14}%, transparent ${glareX + 36}%)`,
        opacity: glareOpacity,
        pointerEvents: "none",
        zIndex: 30,
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  RichBackground – multi-orb animated gradient                       */
/* ------------------------------------------------------------------ */

function RichBackground({
  gradient,
}: {
  gradient: { from: string; to: string };
}) {
  const frame = useCurrentFrame();

  // Smoother, deeper parallax orbs
  const drawOrb = (
    seed: number,
    size: string,
    opacity: string,
    blur: number,
    speed: number
  ) => {
    return (
      <div
        key={seed}
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${seed % 2 === 0 ? gradient.from : gradient.to}${opacity}, transparent 75%)`,
          left: `${50 + Math.sin((frame + seed * 100) / (60 / speed)) * 30}%`,
          top: `${50 + Math.cos((frame + seed * 200) / (85 / speed)) * 25}%`,
          transform: "translate(-50%, -50%)",
          filter: `blur(${blur}px)`,
        }}
      />
    );
  };

  return (
    <AbsoluteFill>
      {[
        drawOrb(10, "90%", "22", 140, 0.4),
        drawOrb(40, "70%", "18", 110, 0.6),
        drawOrb(70, "50%", "14", 80, 0.8),
        drawOrb(100, "40%", "10", 60, 1.2),
      ]}
      {/* Dynamic central ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, ${gradient.from}12 0%, transparent 70%)`,
          opacity: 0.5 + Math.sin(frame / 30) * 0.1,
        }}
      />
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/*  PersistentLightLeak – ambient anamorphic-ish flare                  */
/* ------------------------------------------------------------------ */

function PersistentLightLeak() {
  const frame = useCurrentFrame();

  const x = interpolate(frame, [0, 400], [-30, 70], {
    extrapolateRight: "extend",
  });
  const opacity = 0.2 + Math.sin(frame / 60) * 0.1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.03) ${x}%, transparent ${x + 25}%)`,
        opacity,
        pointerEvents: "none",
        zIndex: 5,
        filter: "blur(40px)",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  SceneProgressDots                                                   */
/* ------------------------------------------------------------------ */

function SceneProgressDots({
  sceneCount,
  effectiveDuration,
  startFrame,
}: {
  sceneCount: number;
  effectiveDuration: number;
  startFrame: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 8,
        alignItems: "center",
        zIndex: 20,
      }}
    >
      {Array.from({ length: sceneCount }).map((_, i) => (
        <SceneDot
          key={i}
          index={i}
          totalScenes={sceneCount}
          effectiveDuration={effectiveDuration}
          startFrame={startFrame}
        />
      ))}
    </div>
  );
}

function SceneDot({
  index,
  totalScenes,
  effectiveDuration,
  startFrame,
}: {
  index: number;
  totalScenes: number;
  effectiveDuration: number;
  startFrame: number;
}) {
  const frame = useCurrentFrame();
  const sceneStart = startFrame + (index * effectiveDuration);
  const sceneEnd = startFrame + ((index + 1) * effectiveDuration);
  const isLast = index === totalScenes - 1;
  const isActive = frame >= sceneStart && (isLast ? true : frame < sceneEnd);

  const dotWidth = isActive
    ? interpolate(frame, [sceneStart, sceneStart + 12], [5, 22], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 5;

  return (
    <div
      style={{
        width: dotWidth,
        height: 4,
        borderRadius: 2,
        background: isActive ? "#a78bfa" : "rgba(255,255,255,0.22)",
        boxShadow: isActive ? "0 0 8px rgba(167,139,250,0.5)" : "none",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */

export function calculateDuration(sceneCount: number): number {
  if (sceneCount === 0) return FPS * 5;
  const INTRO_DURATION = 60;
  const effectiveDuration = SCENE_DURATION_FRAMES - TRANSITION_DURATION_FRAMES;
  return INTRO_DURATION + (effectiveDuration * sceneCount) + TRANSITION_DURATION_FRAMES;
}
