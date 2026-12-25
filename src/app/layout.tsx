import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Navbar } from "../../components"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

// todo: Get the pictures generate by gemeni and use it before the deployment.
export const metadata: Metadata = {
  title: "Muhammad Talha | Full-Stack Developer Building AI Products (MERN / Next.js)",
  description: "Full-stack AI developer building HandoutAI, a tool-calling shopping assistant, and a live WhatsApp booking system for a clinic.",

  // 1. Core indexing configurations
  metadataBase: new URL("https://talhadev.tech"),
  alternates: {
    canonical: "/",
  },

  // 2. Keywords (Clean array of strings for non-Google scrapers)
  keywords: [
    "Muhammad Talha",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Engineer",
    "Full Stack Web Developer",
    "JavaScript Developer",
    "TypeScript Portfolio",
    "AI Product Engineering",
    "Mistral API",
    "AI Agents",
  ],

  // 3. Open Graph (For LinkedIn, Discord, Facebook previews)
  openGraph: {
    title: "Muhammad Talha | Full-Stack Developer Building AI Products (MERN / Next.js)",
    description: "Full-stack AI developer building HandoutAI, a tool-calling shopping assistant, and a live clinic WhatsApp booking system.",
    url: "https://talhadev.tech",
    siteName: "TalhaDev Portfolio",
    images: [
      {
        url: "/talha-og.webp", // Add a nice screenshot image named 'talha-og.webp' inside your public folder
        width: 1200,
        height: 630,
        alt: "Muhammad Talha Developer Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // 4. Twitter Cards (For X/Twitter link expansion)
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Talha | Full-Stack Developer Building AI Products (MERN / Next.js)",
    description: "Full-stack AI developer building HandoutAI, a tool-calling shopping assistant, and a live clinic WhatsApp booking system.",
    images: ["/talha-og.webp"],
  },

  // Favicon and icons (Optional, but good for branding)
  icons: {
    icon: "/talha.ico",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", url: "/favicon-32x32.png", sizes: "32x32" },
      { rel: "icon", url: "/favicon-16x16.png", sizes: "16x16" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0F1E",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-screen  max-w-[1300px]  mx-auto bg-background font-sans text-foreground">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
