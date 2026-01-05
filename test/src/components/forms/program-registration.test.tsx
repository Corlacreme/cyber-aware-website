import { render, screen } from '@testing-library/react'
import ProgramRegistration from '@/src/components/forms/program-registration'

describe('ProgramRegistration', () => {
      test('renders registration form fields', () => {
        render(<ProgramRegistration />)
        expect(screen.getByText(/community program registration/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /register for program/i })).toBeInTheDocument()
  })
})