import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Care Planning Portal",
  description: "MoCA Cognitive Assessment & Advance Care Planning Guide",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
