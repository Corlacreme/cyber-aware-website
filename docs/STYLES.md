# Styling Guide

## Tailwind CSS Configuration

[tailwind.config.js](tailwind.config.js)

### Theme Extensions

- **Colors** (CSS Variables via shadcn):
  ```css
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 100%;
  --card-foreground: 240 10% 3.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 240 10% 3.9%;
  --primary: 240 5.3% 10%; /* Customize */
  --primary-foreground: 0 0% 98%;
  --secondary: 240 4.8% 95.9%;
  --secondary-foreground: 240 5.9% 10%;
  --muted: 240 4.8% 95.9%;
  --muted-foreground: 240 3.8% 46.1%;
  --accent: 240 4.8% 95.9%;
  --accent-foreground: 240 5.9% 10%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 5.9% 90%;
  --input: 240 5.9% 90%;
  --ring: 240 5.9% 10%;
  --chart-1: 12 76% 61%;
  --chart-2: 173 58% 39%;
  --chart-3: 197 37% 24%;
  --chart-4: 43 74% 66%;
  --chart-5: 27 87% 67%;
  --radius: 0.5rem;
  ```

  Defined in `app/globals.css`.

- **Border Radius**:
  - lg: var(--radius)
  - md: calc(var(--radius) - 2px)
  - sm: calc(var(--radius) - 4px)

## Responsive Breakpoints

Tailwind defaults:

| Variant | Min-Width | Max-Width | CSS |
|---------|-----------|-----------|-----|
| `sm:` | 640px | - | ≥640px |
| `md:` | 768px | - | ≥768px |
| `lg:` | 1024px | - | ≥1024px |
| `xl:` | 1280px | - | ≥1280px |
| `2xl:` | 1536px | - | ≥1536px |

## shadcn/ui

- Style: [`new-york`](https://ui.shadcn.com/docs/theming#styles)
- [components.json](components.json): rsc: true, tsx: true, cssVariables: true
- Add components: `npx shadcn@latest add button`
- Path: `src/components/ui/`

## Global Styles

- `app/globals.css`: Base, Tailwind directives, CSS vars
- `src/styles/globals.css`: Additional?

## Custom Components

Use `cn()` utility from [utils.ts](src/lib/utils.ts) for conditional classes.

## Best Practices

- Use CSS vars for theming
- Responsive: mobile-first
- Dark mode: `dark:` prefix
- Animations: `animate-*` or Framer Motion","parameter name="line_count">67