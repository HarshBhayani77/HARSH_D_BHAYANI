import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  title: "Harsh Bhayani — Software Developer & Product Builder",
  description:
    "Portfolio of Harsh Bhayani — Computer Engineering student (2024–2028) and independent full-stack developer (DATJ Infotech) building production web apps, e-commerce systems, and AI-powered tools.",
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
    title: "Harsh Bhayani — Software Developer & Product Builder",
    description:
      "Production web applications, e-commerce platforms, APIs, VPS infrastructure, and AI-powered tools.",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('hb-theme');var next=(t==='light'||t==='dark')?t:'dark';var r=document.documentElement;r.classList.remove('dark','light');r.classList.add(next);r.style.colorScheme=next;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="spatial-canvas min-h-full flex flex-col text-zinc-900 selection:bg-[#b91c1c]/20 selection:text-zinc-950 dark:text-zinc-100 dark:selection:bg-[#b91c1c]/30 dark:selection:text-white">
        <Script id="hb-theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        {children}
      </body>
    </html>
  );
}
