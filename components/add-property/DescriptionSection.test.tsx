import { render, screen } from '@testing-library/react'
import { DescriptionSection } from './DescriptionSection'

describe('DescriptionSection', () => {
  it('renders the description textarea and counter', () => {
    render(<DescriptionSection />)
    expect(screen.getByRole('heading', { name: /description/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/describe the property features/i)).toBeInTheDocument()
    expect(screen.getByText(/0 \/ 2000 characters/i)).toBeInTheDocument()
  })

  it('renders rich text buttons', () => {
    render(<DescriptionSection />)
    // Using test ids or aria labels might be better for icons
    expect(screen.getByRole('button', { name: /bold/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /italic/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /list/i })).toBeInTheDocument()
  })
})
