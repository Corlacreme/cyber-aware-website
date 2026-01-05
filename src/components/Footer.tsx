"use client";

import Image from 'next/image'
import Link from 'next/link'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { menuItems } from '../lib/data'
import type { MenuItem } from '@/src/lib/interfaces'
import { memo } from 'react'

/**
 * Footer component with logo, quick links, contact info, newsletter signup.
 * Responsive grid layout using Cards.
 *
 * @returns JSX footer
 */

function Footer() {
  return (
    <footer role="contentinfo" aria-label="Footer" className="bg-muted/40 border-t py-16 mt-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and Description */}
          <Card className="border-0 bg-white shadow-lg">
            <CardHeader>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <Image
                  src="/images/logo-banner.png"
                  alt="CyberAware Group logo"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-auto"
                />
                <CardTitle className="text-2xl font-bold text-primary">CyberAwareGroup</CardTitle>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Empowering minority communities with the knowledge to navigate the digital world safely.
              </p>
            </CardHeader>
          </Card>

          {/* Quick Links */}
          <Card className="border-0 bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors block"
                >
                  {item.label}
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="border-0 bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0 text-sm text-muted-foreground">
              <p>info@cyberawaregroup.org</p>
              <p>(555) 123-4567</p>
              <p>123 Digital Street, Suite 101</p>
              <p>Tech City, TC 12345</p>
            </CardContent>
          </Card>

          {/* Subscribe */}
          <Card className="border-0 bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Subscribe</CardTitle>
              <p className="text-muted-foreground text-sm">Get our latest updates and resources.</p>
            </CardHeader>
            <CardContent className="pt-0">
              <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()} aria-labelledby="subscribe-title">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your email"
                  aria-label="Email address for newsletter subscription"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <Button variant="primary" type="submit" className="w-full">
                  Subscribe
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="border-t pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} CyberAwareGroup. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default memo(Footer);