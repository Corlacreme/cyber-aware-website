import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Toaster } from "@/src/components/ui/sonner";
import { PwaInstaller } from '@/src/components/pwa-installer';
import { Providers } from "@/src/components/providers";
import Navigation from "@/src/components/navigation";
import { Analytics } from "@/src/components/analytics";
import { CookieConsent } from "@/src/components/cookie-consent";
import Footer from "@/src/components/footer"; 
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: 'Cyber Aware Group',
    template: '%s | Cyber Aware Group'
  },
  description: "Cyber Aware Group is a social enterprise dedicated to protecting communities from digital threats. We deliver non-profit driven social impact projects, including AI-powered security tools, community-focused training, and expert consulting to empower individuals, families, and SMEs against cybercrime and fraud.",
  metadataBase: new URL('https://cyberawaregroup.org'),
  icons: {
    icon: "/images/network-icon.png",
    apple: [
      {
        url: "/images/network-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: 'Cyber Aware Group',
    description: 'Cyber Aware Group is a social enterprise dedicated to protecting communities from digital threats. We deliver non-profit driven social impact projects, including AI-powered security tools, community-focused training, and expert consulting to empower individuals, families, and SMEs against cybercrime and fraud.',
    url: 'https://cyberawaregroup.org',
    siteName: 'Cyber Aware Group',
    images: [
      {
        url: '/images/hero-community.png',
        width: 1920,
        height: 1080,
        alt: 'Cyber Aware Group',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cyber Aware Group',
    images: ['/images/hero-community.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#9333ea',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Cyber Aware Group",
              "alternateName": "CAG",
              "url": "https://cyberawaregroup.org",
              "logo": "/images/network-icon.png",
              "description": "Cyber Aware Group is a social enterprise dedicated to protecting communities from digital threats. We deliver non-profit driven social impact projects, including AI-powered security tools, community-focused training, and expert consulting to empower individuals, families, and SMEs against cybercrime and fraud.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Manchester",
                "addressRegion": "England",
                "addressCountry": "GB"
              },
              "sameAs": [
                "https://www.linkedin.com/company/cyberawaregroup",
                "https://twitter.com/cyberawaregroup"
              ],
              "founder": [
                {
                  "@type": "Person",
                  "name": "Kolawole Abolarin",
                  "jobTitle": "Founder"
                },
                {
                  "@type": "Person",
                  "name": "ADD_SECOND_FOUNDER_NAME",
                  "jobTitle": "Co-Founder"
                }
              ],
              "knowsAbout": [
                "Cybersecurity",
                "Cybercrime Prevention",
                "AI in Security",
                "Community Education"
              ]
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-grow">
            <Providers>{children}</Providers>
          </main>
          <Footer />
        </div>
        <Toaster />
        <PwaInstaller />
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
