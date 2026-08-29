import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpamIt — AI Email Spam Classifier",
  description: "A fast AI-powered email spam classifier built with Next.js."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}