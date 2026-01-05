import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import ContactForm from '@/src/components/forms/contact-form'

describe('ContactForm', () => {
      beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn())
    
  })

  afterEach(() => {
        vi.unstubAllGlobals()
    
  })

  test('renders form fields', () => {
        render(<ContactForm />)
        expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/inquiry type/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
    
  })

  test('submits form and shows success', async () => {
        const mockFetch = vi.fn().mockResolvedValue({
          ok: true,
          json: () => Promise.resolve({ result: 'success' })
    })
    vi.stubGlobal('fetch', mockFetch)

    render(<ContactForm />)

    const nameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/email address/i)
    const messageInput = screen.getByLabelText(/message/i)
    const submitButton = screen.getByRole('button', { name: /send message/i })

    await userEvent.type(nameInput, 'Test User')
    await userEvent.type(emailInput, 'test@example.com')
    await userEvent.type(messageInput, 'Test message')
    await userEvent.click(submitButton)

    await waitFor(() => expect(screen.getByText(/thank you!/i)).toBeInTheDocument())
    expect(mockFetch).toHaveBeenCalledWith('/api/register/contact', expect.any(Object))
  })
})