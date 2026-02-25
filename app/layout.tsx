/* eslint-disable @next/next/no-page-custom-font */
// ============================================
// app/layout.tsx
// The root layout wraps every page in the app.
// We set the font, metadata, and global styles here.
// ============================================

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jarvis — Smart Academic Management for Modern Schools",
  description:
    "Jarvis replaces messy spreadsheets and manual grading with a single intelligent platform. Built for African private schools, JHS, and SHS academies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — Playfair Display for headings, DM Sans for body */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}