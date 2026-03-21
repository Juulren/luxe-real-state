import { render, screen } from '@testing-library/react'
import { PropertyGrid } from './property-grid'
import { mockProperties } from '@/lib/mock-data'

describe('PropertyGrid', () => {
  it('renders a list of property cards', () => {
    render(<PropertyGrid properties={mockProperties} />)
    // Checking for a few titles from the mock data
    expect(screen.getByText(/the glass pavilion/i)).toBeInTheDocument()
    expect(screen.getByText(/azure heights penthouse/i)).toBeInTheDocument()
    expect(screen.getByText(/modern family home/i)).toBeInTheDocument()
  })

  it('renders the correct number of cards', () => {
    render(<PropertyGrid properties={mockProperties} />)
    // Each card has a heading (h3)
    const headings = screen.getAllByRole('heading', { level: 3 })
    expect(headings.length).toBe(mockProperties.length)
  })
})
