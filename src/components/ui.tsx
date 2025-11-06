import { createStitches } from "@stitches/react";

export const { styled, css, globalCss, keyframes, theme } = createStitches({
  theme: {
    colors: {
      bg: "#0b0c0f",
      panel: "#111317",
      text: "#e7e7ea",
      subtext: "#a0a1a6",
      muted: "#2a2d34",
      brand: "#6ee7b7",
      border: "#1f232b"
    },
    radii: { xl: "16px", lg: "12px", md: "10px", sm: "8px" },
    space: { 1: "4px", 2: "8px", 3: "12px", 4: "16px", 5: "20px", 6: "24px", 8: "32px" },
    fonts: { ui: "Inter, system-ui, sans-serif", mono: "ui-monospace, monospace" }
  }
});

export const globalStyles = globalCss({
  "*": { boxSizing: "border-box" },
  html: { backgroundColor: "$bg", color: "$text" },
  body: { margin: 0, fontFamily: "$ui" },
  "::selection": { background: "$brand", color: "#000" }
});