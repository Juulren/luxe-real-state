import { render, screen } from '@testing-library/react'
import { PropertyCard } from './property-card'
import { mockProperties } from '@/lib/mock-data'

describe('PropertyCard', () => {
  const property = mockProperties[0]

  it('renders property details', () => {
    render(<PropertyCard property={property} />)
    expect(screen.getByText(property.title)).toBeInTheDocument()
    expect(screen.getByText(property.location)).toBeInTheDocument()
    expect(screen.getByText(/\$5,250,000/)).toBeInTheDocument()
  })

  it('renders the cover image', () => {
    render(<PropertyCard property={property} />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', expect.stringContaining('glass-pavilion-1.jpg'))
  })

  it('renders badges correctly', () => {
    render(<PropertyCard property={property} />)
    expect(screen.getByText(/exclusive/i)).toBeInTheDocument()
    expect(screen.getByText(/for sale/i)).toBeInTheDocument()
  })
})
