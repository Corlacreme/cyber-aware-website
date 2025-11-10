import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cyber Aware Group",
  description:
    "Cyber Aware Group is a non-profit organization dedicated to empowering communities with the knowledge and skills to stay safe from cybercrime.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.className} antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}