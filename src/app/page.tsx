// src/app/page.tsx
"use client";

import { useState } from "react";
import { createStitches } from "@stitches/react";

/** ---- Stitches Theme (Purple / Modern) ---- */
const { styled, css } = createStitches({
  theme: {
    colors: {
      // arka plan ve tonlar
      bgFrom: "#f5f3ff", // very light purple
      bgTo: "#ffffff",
      card: "rgba(255,255,255,0.75)",
      cardBorder: "rgba(120, 53, 255, 0.25)", // purple-600 @ 25%
      text: "#1f1f29",
      muted: "#6b7280",

      // accent mor
      accent: "#7c3aed", // purple-600
      accentHover: "#6d28d9", // purple-700
      accentSoft: "rgba(124, 58, 237, 0.12)",

      // kontur gölge
      ring: "rgba(124,58,237,0.35)",
      border: "#e9e5ff",
    },
    fonts: {
      main: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
      mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    },
    radii: {
      md: "14px",
      lg: "18px",
      xl: "22px",
      full: "999px",
    },
    shadows: {
      card: "0 10px 30px rgba(124, 58, 237, 0.10), 0 6px 12px rgba(17, 12, 34, 0.06)",
      focus: "0 0 0 4px rgba(124,58,237,0.20)",
    },
  },
  media: {
    sm: "(max-width: 640px)",
  },
});

/** ---- Layout ---- */
const Wrap = styled("main", {
  minHeight: "100vh",
  display: "grid",
  placeItems: "center",
  padding: 24,
  background: "linear-gradient(165deg, $bgFrom 0%, $bgTo 100%)",
  fontFamily: "$main",
});

const Shell = styled("div", {
  width: "100%",
  maxWidth: 860,
  display: "grid",
  gap: 18,
});

const Header = styled("header", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 12,
});

const Brand = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: 10,
  "& span.logo": {
    width: 42,
    height: 42,
    borderRadius: "$full",
    background: "radial-gradient(100% 100% at 50% 0%, #A78BFA 0%, #7C3AED 65%, #5B21B6 100%)",
    boxShadow: "0 8px 20px rgba(124,58,237,0.35)",
  },
});

const Title = styled("h1", {
  margin: 0,
  fontSize: 26,
  color: "$text",
  letterSpacing: -0.2,
});

const Subtle = styled("p", {
  margin: 0,
  color: "$muted",
  fontSize: 14,
});

const Card = styled("section", {
  background: "$card",
  border: "1px solid $cardBorder",
  borderRadius: "$xl",
  boxShadow: "$card",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  overflow: "hidden",
});

/** ---- Form ---- */
const Panel = styled("div", {
  padding: 18,
  "@sm": { padding: 14 },
});

const Label = styled("label", {
  display: "block",
  fontWeight: 600,
  color: "$text",
  marginBottom: 8,
  letterSpacing: 0.2,
});

const TextArea = styled("textarea", {
  width: "100%",
  minHeight: 160,
  padding: 14,
  borderRadius: "$lg",
  border: "1px solid $border",
  outline: "none",
  background: "white",
  color: "$text",
  fontSize: 15,
  transition: "box-shadow .15s ease, border-color .15s ease, transform .05s ease",
  "&::placeholder": { color: "$muted" },
  "&:focus": {
    borderColor: "$accent",
    boxShadow: "$focus",
  },
  "&:active": { transform: "translateY(0.5px)" },
});

const Row = styled("div", {
  display: "flex",
  gap: 10,
  flexWrap: "wrap",
  alignItems: "center",
  marginTop: 12,
});

const Button = styled("button", {
  appearance: "none",
  border: "1px solid $cardBorder",
  background: "linear-gradient(180deg, $accent 0%, $accentHover 100%)",
  color: "white",
  padding: "11px 16px",
  borderRadius: "$md",
  fontWeight: 700,
  letterSpacing: 0.2,
  cursor: "pointer",
  transition: "transform .06s ease, box-shadow .15s ease, filter .15s ease",
  boxShadow: "0 8px 18px rgba(124,58,237,0.28)",
  "&:hover": { filter: "brightness(1.03)" },
  "&:active": { transform: "translateY(1px)" },
  "&:disabled": { opacity: 0.6, cursor: "not-allowed" },
});

const Ghost = styled("button", {
  appearance: "none",
  border: "1px solid $cardBorder",
  background: "$accentSoft",
  color: "$accent",
  padding: "11px 14px",
  borderRadius: "$md",
  fontWeight: 600,
  cursor: "pointer",
  transition: "background .15s ease",
  "&:hover": { background: "rgba(124,58,237,0.18)" },
});

const Hint = styled("div", {
  marginLeft: "auto",
  color: "$muted",
  fontSize: 13,
});

/** ---- Output ---- */
const Output = styled("pre", {
  margin: 0,
  padding: 16,
  background: "linear-gradient(180deg, #ffffff, #faf7ff)",
  borderTop: "1px solid $border",
  color: "$text",
  fontFamily: "$mono",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
});

/** ---- Page ---- */
export default function Page() {
  const [input, setInput] = useState("");
  const [out, setOut] = useState("");

  return (
    <Wrap>
      <Shell>
        <Header>
          <Brand>
            <span className="logo" />
            <div>
              <Title>Humanizer</Title>
              <Subtle>Make your text sound naturally human — in one click.</Subtle>
            </div>
          </Brand>
          <Ghost
            onClick={() => window?.open("https://stitches.dev", "_blank")}
            aria-label="Stitches Docs"
          >
            Stitches Docs
          </Ghost>
        </Header>

        <Card>
          <Panel>
            <Label htmlFor="in">Input</Label>
            <TextArea
              id="in"
              placeholder="Paste your text here…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <Row>
              <Button onClick={() => setOut(input)} disabled={!input.trim()}>
                Humanize
              </Button>
              <Ghost onClick={() => { setInput(""); setOut(""); }}>
                Clear
              </Ghost>
              <Hint>Demo UI only — connect your model later.</Hint>
            </Row>
          </Panel>

          <Output className={css({ borderTop: "1px solid $border" })()}>
            {out || "—"}
          </Output>
        </Card>
      </Shell>
    </Wrap>
  );
}