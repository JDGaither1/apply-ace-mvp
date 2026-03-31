import type { Metadata } from "next";
import "./globals.css";
import AIDisclosure from "./components/AIDisclosure";

export const metadata: Metadata = {
  title: "ApplyAce — Ace Every Application",
  description: "Get an ATS-optimized resume, cover letter, and match score in seconds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AIDisclosure />
        {children}
      </body>
    </html>
  );
}
