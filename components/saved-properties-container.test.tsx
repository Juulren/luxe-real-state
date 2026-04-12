import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SavedPropertiesContainer } from './saved-properties-container';
import { removeFavorite } from '@/lib/user-actions';

jest.mock('@/lib/user-actions', () => ({
  removeFavorite: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: jest.fn(),
  }),
}));

const mockProperties: any[] = [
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

describe('SavedPropertiesContainer', () => {
  it('calls removeFavorite when remove button is clicked', async () => {
    (removeFavorite as jest.Mock).mockResolvedValue(null);
    
    render(<SavedPropertiesContainer initialProperties={mockProperties} userId="user-1" />);
    
    // Search for button by label
    const removeButton = screen.getByLabelText(/remove from favorites/i);
    fireEvent.click(removeButton);
    
    await waitFor(() => {
      expect(removeFavorite).toHaveBeenCalledWith('user-1', '1');
    });
  });
});
