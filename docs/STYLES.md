# Styling Guide

## 🎨 Design System Overview

CyberAware uses a modern, accessible design system built on Tailwind CSS with shadcn/ui components, ensuring consistency, performance, and maintainability across the platform.

## 🛠️ Configuration

### Tailwind CSS Configuration
**File**: `tailwind.config.ts`
```typescript
import type { Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

const config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', ...fontFamily.sans]
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' }
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
} satisfies Config

export default config
```

### CSS Variables (Design Tokens)
**File**: `app/globals.css`
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 84% 4.9%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 84% 4.9%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 221.2 83.2% 53.3%;
  --radius: 0.5rem;
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --card: 222.2 84% 4.9%;
  --card-foreground: 210 40% 98%;
  --popover: 222.2 84% 4.9%;
  --popover-foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  --primary-foreground: 222.2 84% 4.9%;
  --secondary: 217.2 32.6% 17.5%;
  --secondary-foreground: 210 40% 98%;
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  --accent: 217.2 32.6% 17.5%;
  --accent-foreground: 210 40% 98%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 210 40% 98%;
  --border: 217.2 32.6% 17.5%;
  --input: 217.2 32.6% 17.5%;
  --ring: 224.3 76.3% 94.1%;
}

@layer base {
  html {
    color-scheme: light dark;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

## 🧩 Component System

### shadcn/ui Integration
- **Style**: `new-york` theme with modern, accessible components
- **Configuration**: `components.json` with RSC support
- **Components**: Located in `src/components/ui/`
- **Installation**: `npx shadcn@latest add [component]`

### Custom Component Patterns
```typescript
// src/components/ui/custom-component.tsx
import { cn } from '@/src/lib/utils'

interface CustomComponentProps {
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
  children: React.ReactNode
}

export function CustomComponent({
  className,
  variant = 'default',
  size = 'default',
  children,
  ...props
}: CustomComponentProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:pointer-events-none',
        {
          'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'default',
          'border border-input bg-background hover:bg-accent hover:text-accent-foreground': variant === 'outline',
          'hover:bg-accent hover:text-accent-foreground': variant === 'ghost',
          'h-10 px-4 py-2': size === 'default',
          'h-9 px-3 rounded-md': size === 'sm',
          'h-11 px-8 rounded-md': size === 'lg'
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
```

## 📱 Responsive Design

### Breakpoint Strategy
```css
/* Mobile-first approach */
.component {
  /* Base styles (mobile) */
  padding: 1rem;
  
  /* Tablet */
  @media (min-width: 768px) {
    padding: 1.5rem;
  }
  
  /* Desktop */
  @media (min-width: 1024px) {
    padding: 2rem;
  }
  
  /* Large desktop */
  @media (min-width: 1400px) {
    padding: 2.5rem;
  }
}
```

### Tailwind Breakpoints
| Breakpoint | Min Width | Max Width | Usage |
|------------|-----------|-----------|-------|
| `sm:` | 640px | - | Small tablets and up |
| `md:` | 768px | - | Tablets and up |
| `lg:` | 1024px | - | Desktops and up |
| `xl:` | 1280px | - | Large desktops |
| `2xl:` | 1536px | - | Extra large screens |

### Responsive Utilities
```tsx
// Example: Responsive grid layout
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  <Card className="col-span-1 md:col-span-2 lg:col-span-1" />
  <Card className="col-span-1 md:col-span-1 lg:col-span-2" />
</div>

// Example: Responsive typography
<h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
  Responsive Heading
</h1>

// Example: Responsive spacing
<div className="p-4 md:p-6 lg:p-8 xl:p-10">
  Content with responsive padding
</div>
```

## 🎯 Design Tokens & Utilities

### Color System
```typescript
// src/lib/utils.ts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs))
}

// Usage in components
<div className={cn(
  'bg-background',
  'text-foreground',
  'border-border',
  'hover:bg-accent'
)}>
  Content
</div>
```

### Typography Scale
```css
/* Typography scale based on modular scale */
.text-xs { font-size: 0.75rem; line-height: 1rem; }
.text-sm { font-size: 0.875rem; line-height: 1.25rem; }
.text-base { font-size: 1rem; line-height: 1.5rem; }
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
.text-5xl { font-size: 3rem; line-height: 1; }
.text-6xl { font-size: 3.75rem; line-height: 1; }
```

### Spacing Scale
```css
/* Consistent spacing based on 4px grid */
.space-1 { margin: 0.25rem; }
.space-2 { margin: 0.5rem; }
.space-3 { margin: 0.75rem; }
.space-4 { margin: 1rem; }
.space-5 { margin: 1.25rem; }
.space-6 { margin: 1.5rem; }
.space-8 { margin: 2rem; }
.space-10 { margin: 2.5rem; }
.space-12 { margin: 3rem; }
.space-16 { margin: 4rem; }
.space-20 { margin: 5rem; }
.space-24 { margin: 6rem; }
```

## 🎨 Theme System

### Dark/Light Theme Support
```tsx
// Theme provider component
import { ThemeProvider } from '@/src/components/theme-provider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### Custom Theme Extensions
```typescript
// Custom theme colors
const customColors = {
  cyber: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e'
  }
}

// Usage
<div className="bg-cyber-500 text-cyber-50">
  Cyber-themed component
</div>
```

## 🏗️ Component Architecture

### Layout Components
```tsx
// src/components/layout/main-layout.tsx
export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  )
}

// Usage
export default function Page() {
  return (
    <MainLayout>
      <h1>Page Content</h1>
    </MainLayout>
  )
}
```

### Card Components
```tsx
// src/components/ui/security-card.tsx
export function SecurityCard({
  title,
  description,
  icon,
  status,
  children
}: {
  title: string
  description: string
  icon: React.ReactNode
  status?: 'secure' | 'warning' | 'danger'
  children?: React.ReactNode
}) {
  const statusColors = {
    secure: 'border-green-500/20 bg-green-500/10',
    warning: 'border-yellow-500/20 bg-yellow-500/10',
    danger: 'border-red-500/20 bg-red-500/10'
  }

  return (
    <Card className={cn(
      'border-2 transition-all duration-300 hover:shadow-lg',
      status && statusColors[status]
    )}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {icon}
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </div>
          {status && (
            <Badge variant={status === 'secure' ? 'success' : status === 'warning' ? 'warning' : 'destructive'}>
              {status.toUpperCase()}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}
```

## 🎭 Animations & Transitions

### Framer Motion Integration
```tsx
// src/components/ui/motion-wrapper.tsx
import { motion, AnimatePresence } from 'framer-motion'

export function MotionWrapper({
  children,
  className,
  ...props
}: {
  children: React.ReactNode
  className?: string
} & React.ComponentProps<typeof motion.div>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Usage
<MotionWrapper className="grid grid-cols-1 gap-4 md:grid-cols-2">
  <Card>Content 1</Card>
  <Card>Content 2</Card>
</MotionWrapper>
```

### CSS Animations
```css
/* Custom animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

.slide-in {
  animation: slideIn 0.5s ease-out;
}
```

## 🔍 Accessibility Guidelines

### ARIA Labels & Roles
```tsx
// Accessible button component
export function AccessibleButton({
  children,
  onClick,
  ariaLabel,
  disabled = false
}: {
  children: React.ReactNode
  onClick: () => void
  ariaLabel: string
  disabled?: boolean
}) {
  return (
    <button
      className="btn-primary"
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {children}
    </button>
  )
}
```

### Focus Management
```css
/* Focus styles for accessibility */
.focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Skip link for keyboard navigation */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000;
  color: #fff;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
  z-index: 100;
}

.skip-link:focus {
  top: 6px;
}
```

## 📊 Performance Optimization

### CSS-in-JS Optimization
```tsx
// Use Tailwind classes instead of styled-components for better performance
const OptimizedComponent = () => {
  return (
    <div className="flex flex-col gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      {/* Content */}
    </div>
  )
}
```

### Image Optimization
```tsx
// Use Next.js Image component with proper sizing
import Image from 'next/image'

export function OptimizedImage({ src, alt, width, height }: {
  src: string
  alt: string
  width: number
  height: number
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="rounded-lg"
      priority={false}
      loading="lazy"
    />
  )
}
```

## 🧪 Testing Components

### Component Testing
```tsx
// test/components/ui/button.test.tsx
import { render, screen } from '@testing-library/react'
import { Button } from '@/src/components/ui/button'

describe('Button Component', () => {
  it('should render with correct text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('should apply variant classes', () => {
    render(<Button variant="outline">Outline Button</Button>)
    const button = screen.getByText('Outline Button')
    expect(button).toHaveClass('border-input')
  })

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled Button</Button>)
    const button = screen.getByText('Disabled Button')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('opacity-50')
  })
})
```

## 📚 Best Practices

### Naming Conventions
- **Components**: PascalCase (`SecurityCard`, `NavigationMenu`)
- **Utilities**: camelCase (`cn`, `formatDate`)
- **CSS Classes**: kebab-case (`btn-primary`, `card-content`)
- **Files**: kebab-case for pages, PascalCase for components

### File Organization
```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   ├── layout/       # Layout components
│   ├── forms/        # Form components
│   └── features/     # Feature-specific components
├── styles/
│   ├── globals.css   # Global styles
│   └── components/   # Component-specific styles
└── lib/
    └── utils.ts      # Utility functions
```

### Code Splitting
```tsx
// Lazy load heavy components
import dynamic from 'next/dynamic'

const HeavyChart = dynamic(() => import('@/src/components/charts/heavy-chart'), {
  loading: () => <div>Loading chart...</div>,
  ssr: false
})
```

### Responsive Images
```tsx
// Use responsive image sources
export function ResponsiveImage({ sources, alt }: {
  sources: { src: string; width: number; height: number }[]
  alt: string
}) {
  return (
    <picture>
      {sources.map((source, index) => (
        <source
          key={index}
          media={`(min-width: ${source.width}px)`}
          srcSet={source.src}
        />
      ))}
      <img src={sources[0].src} alt={alt} />
    </picture>
  )
}
```

This comprehensive styling guide ensures consistent, accessible, and performant UI development across the CyberAware platform.