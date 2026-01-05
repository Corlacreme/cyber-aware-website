# Dependencies

## Production Dependencies

| Package | Version | Rationale |
|---------|---------|-----------|
| [next](https://nextjs.org) | ^14.2.5 | Core framework (App Router, SSR, API routes) |
| react, react-dom | ^18.3.1 | UI library |
| typescript | ^5 | Type safety |
| lucide-react | ^0.454.0 | Icons |
| class-variance-authority, clsx, tailwind-merge | latest | shadcn/ui utilities |
| [@radix-ui/react-*](https://www.radix-ui.com) | latest | Headless UI primitives (buttons, dialogs, etc.) |
| tailwindcss-animate | ^1.0.7 | Tailwind animations |
| framer-motion | ^11.3.19 | Smooth animations |
| recharts | 2.15.4 | Charts/graphs |
| react-hook-form, zod, @hookform/resolvers | latest | Form handling & validation |
| sonner | ^1.7.4 | Toast notifications |
| next-themes | ^0.4.6 | Dark/light theme |
| react-calendar, react-day-picker | latest | Calendars |
| react-modal | ^3.16.3 | Modals |
| ai, @ai-sdk/openai | latest | AI integration (future?) |
| Others: input-otp, vaul, embla-carousel-react, geist, cmdk, etc. | - | Specialized UI (OTP, drawers, carousels, fonts, commands) |

## Development Dependencies

| Package | Version | Rationale |
|---------|---------|-----------|
| [@playwright/test](https://playwright.dev) | ^1.57.0 | E2E testing |
| vitest, @vitest/* | ^4.0.14 / ^1 | Unit testing & coverage |
| [@testing-library/*](https://testing-library.com) | latest | React testing utils |
| eslint, eslint-config-next | latest | Linting |
| prettier | ^3.3.3 | Formatting |
| tailwindcss, postcss, autoprefixer | ^4.1.9 / ^8.5 / ^10.4.20 | CSS processing |
| @types/* | latest | Type defs |
| vite-tsconfig-paths | ^5.1.4 | Path aliases in tests |

Run `npm ls` for full tree. Update with `npm update`.