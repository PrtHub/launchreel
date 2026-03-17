import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

export function CaptionOverlay({
  text,
  startFrame,
  style = "glass",
}: {
  text: string;
  startFrame: number;
  style?: string;
}) {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame - 15; // Delay text slightly for scene focus

  if (!text || relativeFrame < 0) return null;

  const words = text.split(" ");

  // Shimmer animation for the text
  const shimmerPos = interpolate(relativeFrame, [0, 60], [-100, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: "8%",
        left: "50%",
        transform: `translateX(-50%)`,
        zIndex: 50,
        pointerEvents: "none",
        width: "90%",
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "10px",
      }}
    >
      {words.map((word, i) => {
        const delay = i * 4;
        const wordFrame = relativeFrame - delay;

        // Springy pop-in animation for each word
        const scale = interpolate(wordFrame, [0, 7, 10], [0, 1.15, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.17, 0.67, 0.83, 0.67),
        });

        const opacity = interpolate(wordFrame, [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const isBold = word.startsWith("**") && word.endsWith("**");
        const cleanWord = isBold ? word.replace(/\*\*/g, "") : word;

        // Dynamic Styling based on selected 'style'
        let containerStyle: React.CSSProperties = {
          padding: "10px 18px",
          borderRadius: 12,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
          position: "relative",
          overflow: "hidden",
          transition: "all 0.3s ease",
        };

        switch (style) {
          case "neon":
            containerStyle = {
              ...containerStyle,
              background: "transparent",
              color: isBold ? "#fff" : "rgba(255,255,255,0.9)",
              textShadow: isBold 
                ? "0 0 10px #a78bfa, 0 0 20px #7c3aed, 0 0 30px #7c3aed"
                : "0 0 10px rgba(255,255,255,0.5)",
              border: "none",
              boxShadow: "none",
              fontSize: 32,
              fontWeight: 900,
            };
            break;
          case "cyber":
            containerStyle = {
              ...containerStyle,
              background: isBold ? "#f0f" : "#0ff",
              color: "#000",
              borderRadius: 2,
              fontFamily: '"SF Mono", "Fira Code", monospace',
              fontWeight: 900,
              textTransform: "uppercase",
              padding: "8px 14px",
              boxShadow: isBold ? "4px 4px 0 #0ff" : "4px 4px 0 #f0f",
              clipPath: "polygon(0 0, 100% 0, 100% 85%, 90% 100%, 0 100%)",
            };
            break;
          case "retro":
            containerStyle = {
              ...containerStyle,
              background: "#fff",
              color: "#1a1a1a",
              borderRadius: 4,
              fontFamily: '"Georgia", serif',
              boxShadow: "0 10px 0 rgba(0,0,0,0.1)",
              border: "2px solid #1a1a1a",
              fontSize: 26,
            };
            break;
          case "glass":
          default:
            containerStyle = {
              ...containerStyle,
              background: "rgba(10, 10, 14, 0.82)",
              backdropFilter: "blur(18px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
              color: isBold ? "#fff" : "#e0e0e4",
              ...(isBold && {
                background: "linear-gradient(180deg, #9333ea 0%, #7c3aed 100%)",
                borderColor: "rgba(255, 255, 255, 0.25)",
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)",
              }),
            };
            break;
        }

        return (
          <div
            key={`${i}-${word}`}
            style={{
              opacity,
              transform: `scale(${scale})`,
              display: "inline-block",
            }}
          >
            <div style={containerStyle}>
              {cleanWord}
              {/* Shimmer overlay - only for modern styles */}
              {(style === "glass" || style === "neon") && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: `${shimmerPos}%`,
                    width: "40%",
                    height: "100%",
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                    transform: "skewX(-25deg)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
