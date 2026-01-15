# CyberAware Design System

## Overview

This document defines the unified design system for the CyberAware website, ensuring consistency across all components and pages while maintaining the existing color palette.

## Color Palette

### Primary Colors
- **Primary**: `oklch(0.558 0.288 302.321)` (Dark theme: `oklch(0.985 0 0)`)
- **Primary Foreground**: `oklch(0.985 0 0)` (Dark theme: `oklch(0.205 0 0)`)
- **Purple**: `oklch(0.558 0.288 302.321)` - Used for primary actions and accents
- **Pink**: `oklch(0.592 0.249 0.584)` - Used for gradients and highlights

### Secondary Colors
- **Secondary**: `oklch(0.97 0 0)` (Dark theme: `oklch(0.269 0 0)`)
- **Secondary Foreground**: `oklch(0.205 0 0)` (Dark theme: `oklch(0.985 0 0)`)

### Semantic Colors
- **Success**: `oklch(0.627 0.194 149.214)` (Green-600)
- **Info**: `oklch(0.546 0.245 262.881)` (Blue-600)
- **Warning**: `oklch(0.646 0.222 41.116)` (Orange-600)
- **Error**: `oklch(0.577 0.245 27.325)` (Destructive)

### Neutral Colors
- **Background**: `oklch(1 0 0)` (Dark theme: `oklch(0.145 0 0)`)
- **Foreground**: `oklch(0.145 0 0)` (Dark theme: `oklch(0.985 0 0)`)
- **Muted**: `oklch(0.97 0 0)` (Dark theme: `oklch(0.269 0 0)`)
- **Muted Foreground**: `oklch(0.556 0 0)` (Dark theme: `oklch(0.708 0 0)`)

## Typography

### Font Stack
- **Primary**: `var(--font-geist-sans)` (System font stack)
- **Monospace**: `var(--font-geist-mono)` (For code and technical content)

### Text Hierarchy

#### Headings
- **H1**: `text-5xl lg:text-6xl font-bold` (64px/72px)
- **H2**: `text-4xl lg:text-5xl font-bold` (48px/56px)
- **H3**: `text-3xl lg:text-4xl font-bold` (36px/40px)
- **H4**: `text-2xl lg:text-3xl font-semibold` (24px/28px)
- **H5**: `text-xl lg:text-2xl font-semibold` (20px/24px)
- **H6**: `text-lg lg:text-xl font-semibold` (18px/20px)

#### Body Text
- **Lead**: `text-xl text-gray-600` (20px)
- **Body**: `text-base text-gray-700` (16px)
- **Small**: `text-sm text-gray-600` (14px)
- **Caption**: `text-xs text-gray-500` (12px)

#### Interactive Text
- **Links**: `text-purple-600 hover:text-purple-700`
- **Buttons**: `text-sm font-medium`
- **Labels**: `text-sm font-semibold`

## Spacing System

### Base Unit: 4px (0.25rem)

#### Padding
- **XS**: `p-2` (8px)
- **SM**: `p-3` (12px)
- **MD**: `p-4` (16px)
- **LG**: `p-6` (24px)
- **XL**: `p-8` (32px)
- **2XL**: `p-12` (48px)

#### Margins
- **XS**: `m-2` (8px)
- **SM**: `m-3` (12px)
- **MD**: `m-4` (16px)
- **LG**: `m-6` (24px)
- **XL**: `m-8` (32px)
- **2XL**: `m-12` (48px)

#### Component Spacing
- **Card Padding**: `p-6` (24px)
- **Section Padding**: `py-16` (64px) vertical, `px-4` (16px) horizontal
- **Grid Gap**: `gap-8` (32px) for cards, `gap-12` (48px) for sections

## Shadows

### Shadow Scale
- **None**: No shadow
- **SM**: `shadow-sm` (Subtle elevation)
- **MD**: `shadow-md` (Standard elevation)
- **LG**: `shadow-lg` (Prominent elevation)
- **XL**: `shadow-xl` (High elevation)
- **2XL**: `shadow-2xl` (Maximum elevation)

### Component Shadows
- **Cards**: `shadow-sm` (default), `shadow-lg` (hover)
- **Buttons**: `shadow-sm` (default), `shadow-md` (hover)
- **Navigation**: `shadow-md` (elevation from content)
- **Modals**: `shadow-xl` (high elevation)

## Borders

### Border Width
- **None**: No border
- **SM**: `border` (1px)
- **MD**: `border-2` (2px)
- **LG**: `border-4` (4px)

### Border Colors
- **Default**: `border-border` (theme-based)
- **Primary**: `border-primary` (for primary elements)
- **Destructive**: `border-destructive` (for error states)
- **Input**: `border-input` (for form elements)

### Border Radius
- **None**: `rounded-none`
- **SM**: `rounded-sm` (2px)
- **MD**: `rounded-md` (6px)
- **LG**: `rounded-lg` (8px)
- **XL**: `rounded-xl` (12px)
- **2XL**: `rounded-2xl` (16px)
- **Full**: `rounded-full` (circular)

## Component Standards

### Buttons

#### Variants
```tsx
// Primary (Default)
className="bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"

// Secondary
className="bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80"

// Destructive
className="bg-destructive text-white shadow-sm hover:bg-destructive/90"

// Outline
className="border bg-background shadow-sm hover:bg-accent hover:text-accent-foreground"

// Ghost
className="hover:bg-accent hover:text-accent-foreground"

// Link
className="text-primary underline-offset-4 hover:underline"
```

#### Sizes
```tsx
// Default
className="h-10 px-4 py-2"

// Small
className="h-8 px-3 py-1.5"

// Large
className="h-12 px-6 py-3"

// Icon
className="size-10"
```

### Cards

#### Standard Card
```tsx
<Card className="bg-card text-card-foreground border border-border rounded-xl shadow-sm hover:shadow-lg transition-all">
  <CardHeader className="p-6">
    <CardTitle className="text-xl font-semibold">Title</CardTitle>
    <CardDescription className="text-sm text-muted-foreground">Description</CardDescription>
  </CardHeader>
  <CardContent className="p-6 pt-0">
    {/* Content */}
  </CardContent>
</Card>
```

#### Card Variants
- **Default**: Standard elevation and spacing
- **Hover**: Increased shadow and subtle scale transform
- **Featured**: Larger padding and prominent styling
- **Compact**: Reduced padding for dense layouts

### Navigation

#### Main Navigation
```tsx
<nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b shadow-sm">
  <div className="container mx-auto h-16 flex items-center justify-between px-4">
    {/* Logo and Links */}
  </div>
</nav>
```

#### Navigation Items
- **Default**: Subtle hover effects
- **Active**: Background highlight
- **Mobile**: Sheet-based drawer

### Forms

#### Inputs
```tsx
<input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
```

#### Labels
```tsx
<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" />
```

#### Error States
```tsx
// Input with error
className="ring-destructive/20 border-destructive"

// Error message
className="text-destructive text-sm"
```

## Layout Patterns

### Container
- **Max Width**: `max-w-7xl` (80rem/1280px)
- **Padding**: `px-4 sm:px-6 lg:px-8`
- **Center**: `mx-auto`

### Grid Systems
- **Cards**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`
- **Features**: `grid grid-cols-1 lg:grid-cols-2 gap-12`
- **Stats**: `grid grid-cols-2 md:grid-cols-4 gap-8`

### Section Spacing
- **Default**: `py-16` (64px vertical padding)
- **Featured**: `py-20` (80px vertical padding)
- **Compact**: `py-12` (48px vertical padding)

## Responsive Breakpoints

### Breakpoints
- **SM**: `640px` - Mobile landscape and small tablets
- **MD**: `768px` - Tablets
- **LG**: `1024px` - Desktops
- **XL**: `1280px` - Large desktops

### Responsive Patterns
```tsx
// Text scaling
className="text-4xl md:text-5xl lg:text-6xl"

// Grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"

// Padding responsive
className="p-4 md:p-6 lg:p-8"

// Margin responsive
className="mt-8 md:mt-12 lg:mt-16"
```

## Dark Mode

### Theme Switching
- Uses CSS-in-JS with `data-theme="dark"` attribute
- Automatic via system preference
- Manual toggle available

### Color Adaptations
- All semantic colors have dark variants
- Background/foreground colors invert appropriately
- Shadows and borders adapt for contrast

## Accessibility

### Color Contrast
- All text meets WCAG AA standards (4.5:1)
- Interactive elements meet enhanced standards (3:1)
- Focus states are clearly visible

### Focus Management
- Visible focus rings on interactive elements
- Logical tab order maintained
- Skip links for navigation

### ARIA Labels
- All interactive elements have appropriate labels
- Semantic HTML structure
- Screen reader friendly navigation

## Implementation Guidelines

### Component Naming
- Use descriptive, semantic names
- Follow BEM-like conventions for modifiers
- Keep class names concise but meaningful

### CSS Classes Order
1. Layout classes (`flex`, `grid`, `container`)
2. Spacing classes (`p-4`, `m-2`, `gap-4`)
3. Typography classes (`text-lg`, `font-bold`)
4. Color classes (`bg-primary`, `text-foreground`)
5. Effects classes (`shadow-md`, `rounded-lg`)
6. Responsive classes (`md:flex`, `lg:p-6`)

### Performance
- Use Tailwind's JIT mode for smaller CSS
- Leverage CSS custom properties for theming
- Minimize inline styles in favor of utility classes
- Use `loading="lazy"` for images

### Browser Support
- Modern browsers with CSS Grid and Flexbox support
- Progressive enhancement for older browsers
- Graceful degradation for unsupported features