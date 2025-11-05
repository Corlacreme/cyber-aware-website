import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#9333ea",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://cyberawaregroup.org"),
  title: {
    default: "Cyber Aware Group | Community-Focused Cybersecurity Solutions",
    template: "%s | Cyber Aware Group",
  },
  description:
    "Building cyber-conscious communities through AI-powered protection, education, and partnerships. Protecting vulnerable groups and organizations from cybercrime and fraud.",
  keywords: [
    "cybersecurity",
    "cyber awareness",
    "community protection",
    "AI security",
    "fraud prevention",
    "vulnerable groups",
    "SME security",
    "cyber training",
    "UK cybersecurity",
  ],
  authors: [{ name: "Cyber Aware Group" }],
  creator: "Cyber Aware Group",
  publisher: "Cyber Aware Group",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://cyberawaregroup.org",
    siteName: "Cyber Aware Group",
    title: "Cyber Aware Group | Community-Focused Cybersecurity Solutions",
    description: "Building cyber-conscious communities through AI-powered protection, education, and partnerships.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cyber Aware Group - Building Cyber-Conscious Communities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber Aware Group | Community-Focused Cybersecurity Solutions",
    description: "Building cyber-conscious communities through AI-powered protection, education, and partnerships.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${GeistSans.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
