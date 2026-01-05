import { render, screen } from '@testing-library/react'
import LearnCard from '@/src/components/cards/LearnCard'

describe('LearnCard', () => {
      const props = {
        icon: '🛡️',
        title: 'Test Title',
        description: 'Test description',
        link: '/test'
    
  }

  test('renders card with props', () => {
        render(<LearnCard {...props} />)
    expect(screen.getByText(props.title)).toBeInTheDocument()
    expect(screen.getByText(props.description)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /learn more/i })).toHaveAttribute('href', props.link)
  })
})