'use client'

import { useState, memo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet'
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from './ui/navigation-menu'
import { Menu } from 'lucide-react'
import { menuItems } from '../lib/data'
import type { MenuItem } from '@/src/lib/interfaces'

const aiMenuItems: MenuItem[] = [
  { path: '/vulnerable-groups', label: 'Vulnerable Groups' },
  { path: '/register/ai-shield', label: 'AI Shield' },
]

const fullMenuItems: MenuItem[] = [
  { path: '/', label: 'Home' },
  ...menuItems,
  ...aiMenuItems,
]

/**
 * Navigation component with responsive desktop menu (NavigationMenu) and mobile drawer (Sheet).
 * Uses menuItems from data, sticky header with backdrop blur.
 *
 * @returns JSX navigation bar
 */

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav role="navigation" aria-label="Main navigation" className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b shadow-sm">
      <div className="container mx-auto h-16 flex items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images/logo-banner.png"
            alt="CyberAware Group logo"
            width={140}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </Link>
        <div className="hidden md:block">
          <NavigationMenu className="w-auto">
            <NavigationMenuList className="gap-1">
              {fullMenuItems.map((item) => (
                <NavigationMenuItem key={item.path}>
                  <Link href={item.path} passHref>
                    <NavigationMenuLink asChild className="group flex w-full select-none items-center rounded-md p-2 text-sm leading-none font-medium no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground data-[active]:bg-accent/50">
                      {item.label}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
          <Button variant="primary" size="sm" className="hidden md:block">
            Join Us
          </Button>
          <Sheet onOpenChange={setIsOpen} open={isOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Toggle Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0">
              <nav className="flex flex-col gap-4 p-6">
                {fullMenuItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button variant="primary" className="mt-auto w-full" onClick={() => setIsOpen(false)}>
                  Join Us
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}

export default memo(Navigation);
