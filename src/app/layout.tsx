import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harsh Bhayani â€” Software Developer & Product Builder",
  description:
    "Portfolio of Harsh Bhayani â€” Computer Engineering student (2024â€“2028) and independent full-stack developer (DATJ Infotech) building production web apps, e-commerce systems, and AI-powered tools.",
  keywords: [
    "Harsh Bhayani",
    "Software Developer",
    "Full-Stack Developer",
    "DATJ Infotech",
    "Surat",
    "Next.js",
    "TypeScript",
    "E-commerce Development",
  ],
  openGraph: {
    title: "Harsh Bhayani â€” Software Developer & Product Builder",
    description:
      "Production web applications, e-commerce platforms, APIs, VPS infrastructure, and AI-powered tools.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="spatial-canvas min-h-full flex flex-col text-zinc-100 selection:bg-[#b91c1c]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
