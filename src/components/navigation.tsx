'use client'

import Logo from "@/src/components/logo"
import Link from "next/link"
import { useState, useEffect, useRef, memo } from "react"
import { Button } from "@/src/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false)
  const subMenuRef = useRef<HTMLDivElement>(null)

  const navigationLinks = [
    { href: "/innovation", label: "Innovation" },
    { href: "/learn", label: "Learn" },
    { href: "/events", label: "Events" },
    { href: "/community", label: "Community" },
    { href: "/projects", label: "Projects" },
    { href: "/programs", label: "Programs" },
  ]

  const aiShieldLinks = [
    { href: "/ai-shield", label: "Overview" },
    { href: "/ai-shield/dashboard", label: "Dashboard" },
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
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo size="md" showText={true} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/" className="nav-item text-foreground hover:text-primary transition-colors font-medium px-4 py-2 rounded-md">
              Home
            </Link>

            {/* AI Shield Dropdown */}
            <div className="relative" ref={subMenuRef}>
              <button
                type="button"
                onClick={() => setIsSubMenuOpen(!isSubMenuOpen)}
                className="nav-item text-foreground hover:text-primary transition-colors font-medium px-4 py-2 flex items-center gap-1 rounded-md"
                aria-haspopup="true"
                aria-controls="ai-shield-dropdown"
              >
                AI Shield
                <ChevronDown className={`h-4 w-4 transition-transform ${isSubMenuOpen ? "rotate-180" : ""}`} />
              </button>
              {isSubMenuOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-[150px] bg-card text-card-foreground rounded-lg shadow-lg p-2 z-10 border border-border animate-fade-in"
                  role="menu"
                >
                  {aiShieldLinks.map(link => (
                    <div key={link.href} role="menuitem" className="block text-foreground hover:text-primary hover:bg-accent rounded-md p-3 text-sm font-medium transition-all cursor-pointer" onClick={() => {
                      setIsSubMenuOpen(false);
                      window.location.href = link.href;
                    }}>
                      {link.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {navigationLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-item text-foreground hover:text-primary transition-colors font-medium px-4 py-2 rounded-md">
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
          <div id="mobile-menu" className="md:hidden py-4 border-t border-border animate-slide-down">
            <div className="flex flex-col space-y-2">
              <Link
                  key="/"
                  href="/"
                  className="nav-item text-foreground hover:text-primary transition-colors font-medium py-2 px-4 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
              <Link
                  key="/ai-shield"
                  href="/ai-shield"
                  className="nav-item text-foreground hover:text-primary transition-colors font-medium py-2 px-4 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  AI Shield
                </Link>
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-item text-foreground hover:text-primary transition-colors font-medium py-2 px-4 rounded-md"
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

export default memo(Navigation);
