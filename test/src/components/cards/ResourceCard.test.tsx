import { render, screen } from '@testing-library/react'
import ResourceCard from '@/src/components/cards/ResourceCard'

describe('ResourceCard', () => {
      const props = {
        title: 'Test Resource',
        description: 'Test desc',
        icon: '📚',
        imageSrc: '/test.jpg'
    
  }

  test('renders resource card', () => {
        render(<ResourceCard {...props} />)
    expect(screen.getByText(props.title)).toBeInTheDocument()
    expect(screen.getByText(props.description)).toBeInTheDocument()
    expect(screen.getByAltText(props.title)).toBeInTheDocument()
  })
})