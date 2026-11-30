import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uberes",
  description: "An intelligent service platform built around trusted information and controlled workflows.",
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
