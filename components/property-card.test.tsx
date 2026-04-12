import { render, screen } from '@testing-library/react'
import { PropertyCard } from './property-card'

const mockProperty: any = {
  id: '1',
  title: 'The Glass Pavilion',
  price: 5250000,
  location: 'Beverly Hills, California',
  address: 'Beverly Hills, California',
  beds: 5,
  baths: 4.5,
  area: 4200,
  images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop'],
  status: 'For Sale',
  badge: 'Exclusive',
  type: 'Villa',
};

describe('PropertyCard', () => {
  it('renders property details', () => {
    render(<PropertyCard property={mockProperty} />)
    expect(screen.getByText(mockProperty.title)).toBeInTheDocument()
    expect(screen.getByText(mockProperty.address)).toBeInTheDocument()
    expect(screen.getByText(/\$5,250,000/)).toBeInTheDocument()
  })

  it('renders the cover image', () => {
    render(<PropertyCard property={mockProperty} />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', expect.stringContaining('images.unsplash.com'))
  })

  it('renders status badge in standard mode', () => {
    render(<PropertyCard property={mockProperty} />)
    expect(screen.getByText(/FOR SALE/)).toBeInTheDocument()
  })

  it('renders both badges in featured mode', () => {
    render(<PropertyCard property={mockProperty} featured />)
    expect(screen.getByText(/Exclusive/)).toBeInTheDocument()
    expect(screen.getByText(/\$5,250,000/)).toBeInTheDocument()
  })
})
