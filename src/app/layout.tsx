import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Akaya_Kanadaka, Archivo_Black, Permanent_Marker, Poppins } from "next/font/google"
import { Navbar } from "../../components"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
})
const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-permanent-marker",
})
const akayaKanadaka = Akaya_Kanadaka({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-akaya-kanadaka",
})
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo-black",
})

// todo: Get the pictures generate by gemeni and use it before the deployment.
export const metadata: Metadata = {
  title: "Muhammad Talha | Full-Stack Developer Building AI Products (MERN / Next.js)",
  description: "Explore Muhammad Talha's full-stack portfolio: HandoutAI, an AI shopping agent, and a live clinic WhatsApp booking and queue system.",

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
    description: "Full-stack developer building AI products including HandoutAI, a tool-calling shopping assistant, and a live clinic WhatsApp booking and queue system.",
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
    description: "Full-stack developer building AI products with MERN and Next.js, including HandoutAI, a shopping assistant, and a live clinic WhatsApp system.",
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${permanentMarker.variable} ${akayaKanadaka.variable} ${archivoBlack.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-screen max-w-[1400px] mx-auto bg-background">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
