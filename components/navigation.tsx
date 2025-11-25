'use client'

import Logo from "@/components/logo"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false)
  const subMenuRef = useRef<HTMLDivElement>(null)

  const navigationLinks = [
    { href: "/innovation", label: "Innovation" },
    { href: "/learn/bot", label: "Learn" },
    { href: "/projects", label: "Projects" },
    { href: "/programs", label: "Programs" },    
  ]

  const aiShieldLinks = [
    { href: "/ai-shield", label: "Overview" },
    { href: "/ai-shield/dashboard", label: "Dashboard" },
    { href: "/ai-shield/phishing-test", label: "Phishing Test" },
    { href: "/ai-shield/trends", label: "Trends" },
    { href: "/ai-shield/voice-assistant", label: "Voice Assistant" },
  ]

  // Close dropdown on scroll, click outside, or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (subMenuRef.current && !subMenuRef.current.contains(event.target as Node)) {
        setIsSubMenuOpen(false)
      }
    }

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSubMenuOpen(false)
      }
    }

    const handleScroll = () => {
      setIsSubMenuOpen(false)
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscapeKey)
    document.addEventListener("scroll", handleScroll)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscapeKey)
      document.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo size="md" showText={true} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/" className="text-gray-600 hover:text-purple-600 transition-colors font-medium px-4 py-2">
              Home
            </Link>

            {/* AI Shield Dropdown */}
            <div className="relative" ref={subMenuRef}>
              <button
                type="button"
                onClick={() => setIsSubMenuOpen(!isSubMenuOpen)}
                className="text-gray-600 hover:text-purple-600 transition-colors font-medium px-4 py-2 flex items-center gap-1"
                aria-haspopup="true"
                aria-expanded={isSubMenuOpen}
              >
                AI Shield
                <ChevronDown className={`h-4 w-4 transition-transform ${isSubMenuOpen ? "rotate-180" : ""}`} />
              </button>
              {isSubMenuOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-[150px] bg-white rounded-md shadow-lg p-2 z-10"
                  role="menu"
                >
                  {aiShieldLinks.map(link => (
                    <Link key={link.href} href={link.href} passHref legacyBehavior>
                      <a onClick={() => setIsSubMenuOpen(false)} role="menuitem" className="block text-gray-800 hover:text-purple-600 hover:bg-gray-100 rounded-md p-3 text-sm font-medium transition-colors">
                        {link.label}
                      </a>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navigationLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-gray-600 hover:text-purple-600 transition-colors font-medium px-4 py-2">
                {link.label}
              </Link>
            ))}
            </div>

            <div>
            <Link href="/register/ai-shield">
            <Button
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6"
            >Get Protected</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-600 hover:text-purple-600 transition-colors"
              aria-expanded={isOpen}
              aria-controls={isOpen ? "mobile-menu" : undefined}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link
                  key="/"
                  href="/"
                  className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
              <Link
                  key="/ai-shield"
                  href="/ai-shield"
                  className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  AI Shield
                </Link>
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/register/ai-shield">
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-full w-full"
              >
                Get Protected
              </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
