import React from "react";
import { Composition } from "remotion";
import { PromoVideo, calculateDuration } from "./PromoVideo";
import { FPS } from "./types";
import type { PromoVideoProps } from "./types";

const defaultProps: PromoVideoProps = {
  scenes: [
    {
      screenshotUrl: "https://placehold.co/1920x1200/1a1a2e/ffffff?text=Screenshot+1",
      caption: "Upload your data",
      cursorX: 70,
      cursorY: 60,
    },
    {
      screenshotUrl: "https://placehold.co/1920x1200/1a1a2e/ffffff?text=Screenshot+2",
      caption: "Wait 2 seconds",
      cursorX: 50,
      cursorY: 50,
    },
    {
      screenshotUrl: "https://placehold.co/1920x1200/1a1a2e/ffffff?text=Screenshot+3",
      caption: "Magic results",
      cursorX: 60,
      cursorY: 40,
    },
  ],
  background: "purple-gradient",
  deviceFrame: "safari",
  watermark: true,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PromoVideoComponent = PromoVideo as React.FC<any>;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PromoVideo"
        component={PromoVideoComponent}
        durationInFrames={calculateDuration(defaultProps.scenes.length)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
        // Dynamic dimensions for vertical/square
        calculateMetadata={({ props }) => {
          const ratio = (props as unknown as PromoVideoProps).aspectRatio ?? "16:9";
          if (ratio === "9:16") return { width: 1080, height: 1920 };
          if (ratio === "1:1") return { width: 1080, height: 1080 };
          return { width: 1920, height: 1080 };
        }}
      />
      <Composition
        id="PromoVideo720p"
        component={PromoVideoComponent}
        durationInFrames={calculateDuration(defaultProps.scenes.length)}
        fps={FPS}
        width={1280}
        height={720}
        defaultProps={defaultProps}
        calculateMetadata={({ props }) => {
          const ratio = (props as unknown as PromoVideoProps).aspectRatio ?? "16:9";
          if (ratio === "9:16") return { width: 720, height: 1280 };
          if (ratio === "1:1") return { width: 720, height: 720 };
          return { width: 1280, height: 720 };
        }}
      />
    </>
  );
};
