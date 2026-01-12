import React from 'react'
import { render as rtlRender } from '@testing-library/react'
import { ThemeProvider } from '@/src/components/theme-provider'

function AllProviders({ children }: { children: React.ReactNode }) {
      return (
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
    
  )
}

export function render(ui: React.ReactElement, options = {}) {
      function Wrapper({ children }: { children: React.ReactNode }) {
        return <AllProviders>{children}</AllProviders>
  }
  return rtlRender(ui, { wrapper: Wrapper, ...options })
}

export * from '@testing-library/react'