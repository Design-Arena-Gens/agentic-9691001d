import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LandZone Minecraft",
  description: "Egyedi, modern LandZone Minecraft szerver logó bemutató."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
