import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeowClock — Abstract Cat Clocks",
  description: "Beautiful abstract cat clocks. Watch time pass with your favorite feline companions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        padding: 0,
        background: "#0a0a0f",
        color: "#f0f0f0",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        minHeight: "100vh",
      }}>
        {children}
      </body>
    </html>
  );
}
