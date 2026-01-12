import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import Navigation from '@/src/components/Navigation'
import { render as renderWithProviders } from '../../../src/test/test-utils'

describe('Navigation', () => {
    test('renders navigation with logo and menu links', () => {
      renderWithProviders(<Navigation />)
  
      expect(screen.getByRole('navigation')).toBeInTheDocument()
      expect(screen.getByAltText(/cyberaware group logo/i)).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /toggle menu/i })).toBeInTheDocument()
  })

  test('toggles mobile sheet menu', async () => {
      const user = userEvent.setup()
      renderWithProviders(<Navigation />)
  
      const toggleButton = screen.getByRole('button', { name: /toggle menu/i })
    await user.click(toggleButton)

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /join us/i })).toBeInTheDocument()
  })
})