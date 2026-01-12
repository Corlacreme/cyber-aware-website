import { render, screen } from '@testing-library/react'
import TeamMemberCard from '@/src/components/cards/TeamMemberCard'

describe('TeamMemberCard', () => {
      const props = {
        name: 'John Doe',
        role: 'Developer',
        bio: 'Test bio',
        imageSrc: '/test.jpg',
        linkedin: 'https://linkedin.com'
    
  }

  test('renders team member card', () => {
        render(<TeamMemberCard {...props} />)
    expect(screen.getByText(props.name)).toBeInTheDocument()
    expect(screen.getByText(props.role)).toBeInTheDocument()
    expect(screen.getByText(props.bio)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', props.linkedin)
  })
})