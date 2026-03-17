import React from "react";
import { AbsoluteFill } from "remotion";

export function DeviceFrame({
  frame,
  children,
}: {
  frame: string;
  children: React.ReactNode;
}) {
  if (frame === "none") {
    return (
      <div
        style={{
          width: "85%",
          maxWidth: 900,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
        }}
      >
        {children}
      </div>
    );
  }

  if (frame === "iphone") {
    return (
      <div
        style={{
          width: 320,
          borderRadius: 40,
          overflow: "hidden",
          border: "8px solid #27272a",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
          background: "#18181b",
        }}
      >
        {/* Notch */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "8px 0 4px",
            background: "#18181b",
          }}
        >
          <div
            style={{
              width: 120,
              height: 28,
              borderRadius: 14,
              background: "#09090b",
            }}
          />
        </div>
        {children}
      </div>
    );
  }

  // Safari or Chrome browser frame
  const isSafari = frame === "safari";

  return (
    <div
      style={{
        width: "85%",
        maxWidth: 900,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 16px",
          background: isSafari ? "#1c1c1e" : "#202124",
          borderBottom: "1px solid #333",
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ff5f57",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#febc2e",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#28c840",
            }}
          />
        </div>
        {/* URL bar */}
        <div
          style={{
            flex: 1,
            marginLeft: 24,
            marginRight: 24,
            height: 28,
            borderRadius: isSafari ? 8 : 14,
            background: isSafari ? "#2c2c2e" : "#303134",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: "#8e8e93",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            yourapp.com
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
