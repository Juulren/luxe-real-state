import { render, screen } from '@testing-library/react';
import { SavedPropertiesGrid } from './saved-properties-grid';
import { Property } from '@/lib/mock-data';

const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Villa',
    price: 1500000,
    location: 'Los Angeles, CA',
    beds: 4,
    baths: 3,
    area: 2500,
    images: ['/image1.jpg'],
    status: 'For Sale',
    badge: 'Exclusive',
    type: 'Villa',
    description: 'Beautiful villa',
    amenities: ['Pool'],
  },
];

describe('SavedPropertiesGrid', () => {
  it('renders a message when no properties are saved', () => {
    render(<SavedPropertiesGrid properties={[]} />);
    expect(screen.getByText(/no saved properties/i)).toBeInTheDocument();
  });

  it('renders the property list when properties are provided', () => {
    render(<SavedPropertiesGrid properties={mockProperties} />);
    expect(screen.getByText('Modern Villa')).toBeInTheDocument();
    expect(screen.getByText('Los Angeles, CA')).toBeInTheDocument();
  });
});
