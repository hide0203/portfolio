import type { Metadata } from "next";

// Self-hosted fonts (served from node_modules via @fontsource) – no
// runtime dependency on Google's font CDN, in keeping with an
// offline-first build. Rajdhani is the brutalist display/UI face for
// the Netrunner redesign; Fira Code stays put for terminal/HUD
// readouts, which is a nice fit for a data-heavy AI-engineer persona.
import "@fontsource/rajdhani/300.css";
import "@fontsource/rajdhani/400.css";
import "@fontsource/rajdhani/500.css";
import "@fontsource/rajdhani/600.css";
import "@fontsource/rajdhani/700.css";
import "@fontsource/fira-code/400.css";
import "@fontsource/fira-code/500.css";
import "@fontsource/fira-code/600.css";
import "@fontsource/fira-code/700.css";
import "./globals.css";

import { SmoothScroller } from "@/components/SmoothScroller";
import { CanvasBackground } from "@/components/ui/webgl/CanvasBackground";
import { CyberOverlay } from "@/components/ui/CyberOverlay";
import CustomCursor from "@/components/ui/CustomCursor"; // <-- Added Import

export const metadata: Metadata = {
  title: "Kunal Singh – Enterprise-focused AI Developer",
  description:
    "Portfolio of Kunal Singh – building high-utility automated systems, custom machine learning pipelines, and offline-first RAG architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-void font-sans text-zinc-100 antialiased">
        <CustomCursor /> {/* <-- Added Component */}
        <CanvasBackground />
        <CyberOverlay />
        <SmoothScroller>{children}</SmoothScroller>
      </body>
    </html>
  );
}