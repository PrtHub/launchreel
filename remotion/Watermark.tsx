import React from "react";

export function Watermark() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 16,
        right: 20,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: 6,
        opacity: 0.7,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 5,
          background: "linear-gradient(135deg, #a855f7, #6366f1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 20 20" fill="white">
          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
        </svg>
      </div>
      <span
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: 13,
          fontWeight: 600,
          color: "rgba(255,255,255,0.8)",
        }}
      >
        Made with LaunchReel.com
      </span>
    </div>
  );
}
