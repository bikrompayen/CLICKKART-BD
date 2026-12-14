import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLICKKART BD — Try the Frames",
  description: "Six frames, styled on six faces. Explore the line-up, isolate a look, and tap a pin to see the piece.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
