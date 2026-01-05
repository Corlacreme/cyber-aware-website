import { render, screen } from '@testing-library/react'
import { render as renderWithProviders } from '../../src/test/test-utils'
import HomePage from '@/app/page'

describe('HomePage', () => {
      test('renders hero section and main elements', () => {
        renderWithProviders(<HomePage />)
    
        expect(screen.getByRole('heading', { name: /protecting communities/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /join our programs/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /discover ai shield/i })).toBeInTheDocument()
    expect(screen.getByText(/our impact/i)).toBeInTheDocument()
  })
})