# Theme and Branding Integration

## Existing Theme Analysis

### Current Color Palette
Based on the existing project structure, the theme uses:
- **Primary**: Purple (`#9333ea` - from manifest.json)
- **Background**: Light theme with dark mode support
- **Card**: White/light backgrounds with subtle shadows
- **Border**: Subtle gray borders
- **Text**: High contrast with semantic color system

### Typography System
- **Font**: Inter font family (from layout.tsx)
- **Headings**: Bold weights for hierarchy
- **Body**: Regular weights for readability
- **Responsive**: Scales appropriately across breakpoints

### Component Patterns
- **Radix UI**: Consistent component library
- **Tailwind CSS**: Utility-first styling approach
- **Shadcn/ui**: Pre-styled component patterns
- **Accessibility**: ARIA labels and semantic HTML

## Theme Integration Strategy

### 1. Color System Extension
```typescript
// src/lib/theme/community-theme.ts
export const communityColors = {
  // Primary brand colors
  primary: {
    DEFAULT: 'hsl(var(--primary))',
    foreground: 'hsl(var(--primary-foreground))',
  },
  
  // Community-specific colors
  community: {
    purple: {
      50: '#f5f3ff',
      100: '#e9d5ff',
      200: '#c084fc',
      300: '#a855f7',
      400: '#9333ea',
      500: '#7c3aed',
      600: '#6d28d9',
      700: '#5b21b6',
      800: '#4c1d95',
      900: '#3b0764',
    },
    blue: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e3a8a',
      900: '#1e3a8a',
    },
    green: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    }
  },
  
  // Semantic colors
  semantic: {
    error: {
      DEFAULT: 'hsl(var(--destructive))',
      foreground: 'hsl(var(--destructive-foreground))',
    },
    warning: {
      DEFAULT: '#f59e0b',
      foreground: '#1f2937',
    },
    info: {
      DEFAULT: '#3b82f6',
      foreground: '#ffffff',
    },
    success: {
      DEFAULT: '#22c55e',
      foreground: '#ffffff',
    }
  }
};

// CSS-in-JS styles for community components
export const communityStyles = {
  card: {
    base: 'bg-card text-card-foreground border border-border rounded-lg shadow-sm',
    hover: 'hover:shadow-md hover:border-border/80',
    active: 'active:shadow-lg active:border-border/60'
  },
  
  button: {
    primary: 'bg-purple-600 hover:bg-purple-700 text-white',
    secondary: 'bg-muted hover:bg-muted/80 text-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground'
  },
  
  text: {
    primary: 'text-foreground',
    secondary: 'text-muted-foreground',
    subtle: 'text-muted-foreground/80'
  }
};
```

### 2. Typography Integration
```typescript
// src/lib/theme/community-typography.ts
export const communityTypography = {
  // Hero text styles
  hero: {
    mobile: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold',
    desktop: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold',
    gradient: 'bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent'
  },
  
  // Heading styles
  heading: {
    h1: 'text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight',
    h2: 'text-xl sm:text-2xl md:text-3xl font-semibold',
    h3: 'text-lg sm:text-xl md:text-2xl font-medium',
    h4: 'text-base sm:text-lg md:text-xl font-medium'
  },
  
  // Body text styles
  body: {
    large: 'text-base sm:text-lg md:text-xl leading-relaxed',
    medium: 'text-sm sm:text-base md:text-lg leading-relaxed',
    small: 'text-xs sm:text-sm md:text-base leading-relaxed',
    caption: 'text-xs sm:text-xs md:text-sm text-muted-foreground'
  },
  
  // Special text styles
  emphasis: {
    strong: 'font-semibold text-foreground',
    muted: 'text-muted-foreground',
    accent: 'text-purple-600 font-medium',
    code: 'font-mono text-sm bg-muted px-1 py-0.5 rounded'
  }
};
```

### 3. Component Theme Integration
```typescript
// src/components/community/ThemedNewsCard.tsx
import { cn } from '@/src/lib/utils';
import { communityStyles, communityTypography } from '@/src/lib/theme/community-theme';

interface ThemedNewsCardProps {
  article: NewsArticle;
  variant?: 'featured' | 'standard';
  className?: string;
}

export function ThemedNewsCard({ article, variant = 'standard', className }: ThemedNewsCardProps) {
  const baseClasses = cn(
    communityStyles.card.base,
    communityStyles.card.hover,
    variant === 'featured' ? 'md:col-span-2' : '',
    className
  );

  const imageClasses = variant === 'featured' 
    ? "relative h-48 sm:h-56 md:h-64 lg:h-72 w-full" 
    : "relative h-32 sm:h-40 md:h-48 lg:h-56 w-full";

  const titleClasses = cn(
    communityTypography.heading.h3,
    'mb-2 sm:mb-3 line-clamp-2'
  );

  const contentClasses = cn(
    communityTypography.body.medium,
    'text-muted-foreground mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-4'
  );

  return (
    <article className={baseClasses}>
      {/* Image Section */}
      {article.imageUrl && (
        <div className={imageClasses}>
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority={variant === 'featured'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <Badge className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-black/70 text-white text-xs sm:text-sm">
            {article.category}
          </Badge>
        </div>
      )}

      {/* Content Section */}
      <div className="p-4 sm:p-6">
        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 sm:h-4 w-3 sm:w-4" />
            {formatDate(article.publishedAt)}
          </span>
          {article.readTime && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 sm:h-4 w-3 sm:w-4" />
              {getReadTimeText(article.readTime)}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className={titleClasses}>
          {article.title}
        </h3>

        {/* Description */}
        <p className={contentClasses}>
          {article.description}
        </p>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs sm:text-sm px-2 py-1">
              {article.source}
            </Badge>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.open(article.url, '_blank')}
            className={cn(communityStyles.button.ghost, 'text-xs sm:text-sm px-2 sm:px-3 py-1')}
          >
            Read Article
            <ExternalLink className="h-3 sm:h-4 w-3 sm:w-4 ml-1 sm:ml-2" />
          </Button>
        </div>
      </div>
    </article>
  );
}
```

### 4. Brand Consistency Features

#### Logo and Branding Integration
```typescript
// src/components/community/CommunityHeader.tsx
import Logo from '@/src/components/logo';
import { Badge } from '@/src/components/ui/badge';

export function CommunityHeader() {
  return (
    <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logo and Title */}
          <div className="text-center lg:text-left">
            <div className="flex justify-center lg:justify-start items-center gap-4 mb-4">
              <Logo size="lg" showText={true} textColor="white" />
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                Community
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Cybersecurity Community
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl opacity-90 max-w-2xl mx-auto lg:mx-0">
              Stay informed with the latest cybersecurity news, insights, and community updates from trusted sources.
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm opacity-80">News Sources</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm opacity-80">Auto Updates</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm opacity-80">Trusted Content</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold">Real-time</div>
              <div className="text-sm opacity-80">Community Feed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

#### Consistent Component Styling
```typescript
// src/components/community/ThemedButton.tsx
import { Button, ButtonProps } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';
import { communityStyles } from '@/src/lib/theme/community-theme';

interface ThemedButtonProps extends ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function ThemedButton({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ThemedButtonProps) {
  
  const variantClasses = {
    primary: communityStyles.button.primary,
    secondary: communityStyles.button.secondary,
    ghost: communityStyles.button.ghost,
    outline: 'border border-border hover:bg-accent hover:text-accent-foreground'
  };

  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-6 py-3'
  };

  return (
    <Button
      className={cn(
        variantClasses[variant],
        sizeClasses[size],
        'rounded-full font-medium transition-all duration-200',
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}
```

### 5. Dark Mode Support
```typescript
// src/lib/theme/dark-mode.ts
export const darkModeStyles = {
  card: {
    base: 'dark:bg-card dark:text-card-foreground dark:border-border',
    hover: 'dark:hover:shadow-lg dark:hover:border-border/80',
  },
  
  background: {
    light: 'bg-background',
    dark: 'dark:bg-background'
  },
  
  text: {
    primary: 'dark:text-foreground',
    secondary: 'dark:text-muted-foreground',
    subtle: 'dark:text-muted-foreground/80'
  }
};

// CSS-in-JS for dark mode specific styles
export const darkModeCSS = `
  .dark .community-gradient {
    background: linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%);
  }
  
  .dark .community-card {
    background: rgba(31, 41, 55, 0.8);
    border: 1px solid rgba(148, 163, 184, 0.2);
  }
`;
```

### 6. Accessibility Integration
```typescript
// src/lib/theme/accessibility.ts
export const accessibilityStyles = {
  focus: {
    outline: 'outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2',
    contrast: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600'
  },
  
  motion: {
    reduce: '@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }'
  },
  
  text: {
    scalable: 'text-base leading-relaxed font-normal',
    highContrast: 'text-foreground bg-background'
  }
};
```

## Integration Points

### 1. Navigation Integration
```typescript
// Update navigation.tsx to include community link
const navigationLinks = [
  { href: "/innovation", label: "Innovation" },
  { href: "/learn", label: "Learn" },
  { href: "/events", label: "Events" },
  { href: "/community", label: "Community" }, // NEW
  { href: "/projects", label: "Projects" },
  { href: "/programs", label: "Programs" },
];
```

### 2. CSS Custom Properties
```css
/* Add to globals.css */
:root {
  --community-primary: #9333ea;
  --community-secondary: #3b82f6;
  --community-accent: #22c55e;
  --community-text: #1f2937;
  --community-bg: #ffffff;
}

.dark {
  --community-text: #f3f4f6;
  --community-bg: #111827;
}
```

### 3. Component Consistency
- Use existing Radix UI components where possible
- Follow established naming conventions
- Maintain consistent spacing and typography
- Ensure proper ARIA labels and semantic HTML

This theme integration ensures the community page feels like a natural part of the existing Cyber Aware Group website while maintaining its unique identity and functionality.