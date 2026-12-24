import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import { HoverEffects } from "@/components/HoverEffects";
import { Intro } from "@/components/Intro";
import { motionBootScript, ScrollMotion } from "@/components/ScrollMotion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yummy Ceylon · Sri Lankan restaurant in Göteborg",
  description:
    "Sri Lankesiska och svenska delikatesser under samma tak. Lunchbuffé vardagar 11–14 · Sri Lankan & Swedish food in Göteborg.",
};

// Dark browser chrome on mobile, edge-to-edge under the notch (the header pads for the safe area).
export const viewport: Viewport = {
  themeColor: "#0a0607",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The boot script adds a class to <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Fraunces:ital,opsz,wght@0,9..144,500..800;1,9..144,500..700&family=Nunito:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Intro />
        <LanguageProvider>
          {children}
          <WhatsAppButton />
        </LanguageProvider>
        <HoverEffects />
        <ScrollMotion />
      </body>
    </html>
  );
}
