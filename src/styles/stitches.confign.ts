import { createStitches } from "@stitches/react";

export const { styled, css, globalCss } = createStitches({
  theme: {
    colors: {
      bg: "#0D0D0D",
      text: "#EAEAEA",
      accent: "#3B82F6",
      card: "#171717",
      border: "#2A2A2A",
    },
    fonts: { main: "Inter, system-ui, sans-serif" },
  },
});
