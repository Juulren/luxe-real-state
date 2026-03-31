import { render, screen } from '@testing-library/react'
import { AgentPropertyList } from './agent-property-list'
import { Property } from '@/lib/mock-data'

describe('AgentPropertyList', () => {
  const mockProperties: Property[] = [
    {
      id: '1',
      title: 'The Glass Pavilion',
      price: 5250000,
      location: 'Beverly Hills, California',
      beds: 5,
      baths: 4.5,
      area: 4200,
      images: ['/img1.jpg'],
      status: 'For Sale',
      badge: 'Exclusive',
      type: 'House',
      description: 'Desc 1',
      amenities: ['Pool']
    },
    {
      id: '2',
      title: 'Sunset Apartments',
      price: 850000,
      location: 'Miami, Florida',
      beds: 2,
      baths: 2,
      area: 1100,
      images: ['/img2.jpg'],
      status: 'For Sale',
      badge: 'None',
      type: 'Apartment',
      description: 'Desc 2',
      amenities: ['Gym']
    }
  ]

  it('renders a list of properties', () => {
    render(<AgentPropertyList properties={mockProperties} />)
    expect(screen.getByText('The Glass Pavilion')).toBeInTheDocument()
    expect(screen.getByText('Sunset Apartments')).toBeInTheDocument()
  })

  it('displays correct property details', () => {
    render(<AgentPropertyList properties={mockProperties} />)
    expect(screen.getByText(/\$5,250,000/)).toBeInTheDocument()
    expect(screen.getByText(/Beverly Hills, California/i)).toBeInTheDocument()
    expect(screen.getByText(/5 Beds/i)).toBeInTheDocument()
    expect(screen.getByText(/4.5 Baths/i)).toBeInTheDocument()
  })

  it('renders an empty state when no properties are provided', () => {
    render(<AgentPropertyList properties={[]} />)
    expect(screen.getByText(/no properties found/i)).toBeInTheDocument()
  })
})
