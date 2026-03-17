import React from "react";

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
          borderRadius: 14,
          overflow: "hidden",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.85), 0 0 130px rgba(139,92,246,0.14)",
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
          width: 336,
          height: 692,
          borderRadius: 54,
          background: "linear-gradient(135deg, #2c2c2e 0%, #1c1c1e 40%, #1c1c1e 60%, #2c2c2e 100%)",
          padding: 8,
          position: "relative",
          boxShadow: `
            0 0 0 1px rgba(255,255,255,0.12),
            0 30px 100px rgba(0,0,0,0.9),
            0 0 150px rgba(139,92,246,0.1)
          `,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Antenna Bands */}
        <div style={{ position: "absolute", top: 40, left: 0, width: "100%", height: 1, background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: 40, left: 0, width: "100%", height: 1, background: "rgba(255,255,255,0.05)" }} />

        {/* Side Buttons V3 (Metallic) */}
        {/* Mute toggle */}
        <div style={{ position: "absolute", left: -3, top: 92, width: 4, height: 28, background: "#1c1c1e", borderRadius: "3px 0 0 3px", border: "1px solid #3a3a3c", borderRight: "none" }} />
        {/* Volume Up */}
        <div style={{ position: "absolute", left: -3, top: 148, width: 4, height: 58, background: "#1c1c1e", borderRadius: "3px 0 0 3px", border: "1px solid #3a3a3c", borderRight: "none", boxShadow: "0 2px 4px rgba(0,0,0,0.4)" }} />
        {/* Volume Down */}
        <div style={{ position: "absolute", left: -3, top: 224, width: 4, height: 58, background: "#1c1c1e", borderRadius: "3px 0 0 3px", border: "1px solid #3a3a3c", borderRight: "none", boxShadow: "0 2px 4px rgba(0,0,0,0.4)" }} />
        {/* Power Button */}
        <div style={{ position: "absolute", right: -3, top: 184, width: 4, height: 92, background: "#1c1c1e", borderRadius: "0 3px 3px 0", border: "1px solid #3a3a3c", borderLeft: "none", boxShadow: "0 2px 4px rgba(0,0,0,0.4)" }} />

        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 48,
            background: "#000",
            padding: 4,
            position: "relative",
            boxShadow: `
              0 0 0 2px #000,
              inset 0 0 0 2px rgba(255,255,255,0.08)
            `,
          }}
        >
          {/* Detailed Screen Bezel (Depth Effect) */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 44,
              overflow: "hidden",
              background: "#050507",
              position: "relative",
              boxShadow: `
                inset 0 0 12px rgba(0,0,0,0.8),
                inset 0 0 2px rgba(255,255,255,0.1)
              `,
            }}
          >
            {/* Dynamic Island V3 (Hyper-real) */}
            <div
              style={{
                position: "absolute",
                top: 10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 104,
                height: 32,
                borderRadius: 22,
                background: "#000",
                zIndex: 100,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 14px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
              }}
            >
              {/* Sensors & Camera dots */}
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, #1a1a2e 0%, #000 70%)", opacity: 0.8 }} />
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, #0c0c1e 0%, #000 70%)" }} />
            </div>

            <div style={{ height: "100%", overflow: "hidden" }}>{children}</div>
            
            {/* Moving Glass Reflection Overlay */}
            <div 
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)",
                pointerEvents: "none",
                zIndex: 90,
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (frame === "pixel") {
    return (
      <div
        style={{
          width: 326,
          height: 686,
          borderRadius: 40,
          background: "linear-gradient(135deg, #2c2c2e 0%, #1c1c1e 40%, #1c1c1e 60%, #2c2c2e 100%)",
          padding: 6,
          position: "relative",
          boxShadow: `
            0 0 0 1px rgba(255,255,255,0.1),
            0 30px 100px rgba(0,0,0,0.9),
            0 0 150px rgba(139,92,246,0.1)
          `,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Buttons */}
        <div style={{ position: "absolute", right: -3, top: 120, width: 4, height: 40, background: "#1c1c1e", borderRadius: "0 3px 3px 0", border: "1px solid #3a3a3c", borderLeft: "none" }} />
        <div style={{ position: "absolute", right: -3, top: 180, width: 4, height: 80, background: "#1c1c1e", borderRadius: "0 3px 3px 0", border: "1px solid #3a3a3c", borderLeft: "none" }} />

        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 36,
            background: "#000",
            padding: 2,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Hole Punch Camera */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: "50%",
              transform: "translateX(-50%)",
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#000",
              zIndex: 100,
              boxShadow: "inset 0 1px 2px rgba(255,255,255,0.2)",
            }}
          />
          <div style={{ height: "100%", overflow: "hidden", borderRadius: 34 }}>{children}</div>
          
          {/* Android Glass Reflection Overlay */}
          <div 
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.02) 100%)",
              pointerEvents: "none",
              zIndex: 90,
            }}
          />
        </div>
      </div>
    );
  }

  if (frame === "ipad") {
    return (
      <div
        style={{
          width: 620,
          height: 440,
          borderRadius: 42,
          background: "linear-gradient(135deg, #2c2c2e 0%, #1c1c1e 40%, #1c1c1e 60%, #2c2c2e 100%)",
          padding: 12,
          position: "relative",
          boxShadow: `
            0 0 0 1px rgba(255,255,255,0.12),
            0 30px 100px rgba(0,0,0,0.9),
            0 0 150px rgba(139,92,246,0.1)
          `,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 34,
            background: "#000",
            padding: 10,
            position: "relative",
            boxShadow: `
              inset 0 0 0 2px rgba(255,255,255,0.08)
            `,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 24,
              overflow: "hidden",
              background: "#050507",
              position: "relative",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.9)",
            }}
          >
            <div style={{ height: "100%", overflow: "hidden" }}>{children}</div>
            {/* iPad Glass Reflection */}
            <div 
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)",
                pointerEvents: "none",
                zIndex: 90,
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (frame === "macbook") {
    return (
      <div style={{ position: "relative", width: 880, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Screen / Lid */}
        <div
          style={{
            width: "100%",
            aspectRatio: "1.6 / 1",
            borderRadius: 24,
            background: "linear-gradient(180deg, #3a3a3c 0%, #1c1c1e 100%)",
            padding: 14,
            position: "relative",
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.1),
              0 20px 60px rgba(0,0,0,0.5)
            `,
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 12,
              background: "#000",
              padding: 0,
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 0 0 4px #000",
            }}
          >
            {/* Display Notch */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 160,
                height: 24,
                background: "#000",
                borderRadius: "0 0 14px 14px",
                zIndex: 100,
              }}
            />
            <div style={{ height: "100%", overflow: "hidden" }}>{children}</div>
            
            {/* Macbook Glass Reflection */}
            <div 
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)",
                pointerEvents: "none",
                zIndex: 90,
              }}
            />
          </div>
        </div>

        {/* Base / Keyboard Part Hint */}
        <div
          style={{
            width: "115%",
            height: 18,
            background: "linear-gradient(180deg, #2c2c2e 0%, #1c1c1e 100%)",
            borderRadius: "0 0 24px 24px",
            marginTop: -4,
            position: "relative",
            boxShadow: "0 15px 50px rgba(0,0,0,0.9)",
            zIndex: 1,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Thumb scoop */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 6,
              background: "rgba(0,0,0,0.4)",
              borderRadius: "0 0 14px 14px",
            }}
          />
        </div>
      </div>
    );
  }

  const isSafari = frame === "safari";

  return (
    <div
      style={{
        width: "85%",
        maxWidth: 900,
        borderRadius: 14,
        overflow: "hidden",
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.05), 0 30px 80px rgba(0,0,0,0.85), 0 0 130px rgba(139,92,246,0.14)",
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 16px",
          background: isSafari
            ? "linear-gradient(180deg, #252528 0%, #1c1c1e 100%)"
            : "linear-gradient(180deg, #28282c 0%, #202124 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Traffic lights with glow */}
        <div style={{ display: "flex", gap: 7, flexShrink: 0 }}>
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#ff5f57",
              boxShadow: "0 0 7px rgba(255,95,87,0.5)",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#febc2e",
              boxShadow: "0 0 7px rgba(254,188,46,0.45)",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#28c840",
              boxShadow: "0 0 7px rgba(40,200,64,0.45)",
            }}
          />
        </div>

        {/* URL bar */}
        <div
          style={{
            flex: 1,
            marginLeft: 20,
            marginRight: 20,
            height: 28,
            borderRadius: isSafari ? 8 : 14,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          {/* Globe icon */}
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            <ellipse cx="6" cy="6" rx="2" ry="4.5" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            <line x1="1.5" y1="6" x2="10.5" y2="6" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          </svg>
          <span
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.32)",
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Mono", monospace',
              letterSpacing: "0.02em",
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
