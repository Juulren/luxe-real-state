import { render, screen } from '@testing-library/react';
import PropertyDetailsPage, { generateMetadata } from './page';
import * as userActions from '../../../lib/user-actions';
import { mockProperties } from '../../../lib/mock-data';

// Mock the user actions
jest.mock('../../../lib/user-actions');

describe('PropertyDetailsPage', () => {
  const mockProperty = mockProperties[0];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('generateMetadata', () => {
    it('should return correct metadata when property exists', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(mockProperty);

      const metadata = await generateMetadata({ params: Promise.resolve({ id: '1' }) });

      expect(metadata).toEqual({
        title: `${mockProperty.title} | LuxeEstate`,
        description: `View details for ${mockProperty.title} located in ${mockProperty.location}.`,
      });
      expect(userActions.fetchPropertyById).toHaveBeenCalledWith('1');
    });

    it('should return default metadata when property does not exist', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata({ params: Promise.resolve({ id: '999' }) });

      expect(metadata).toEqual({
        title: 'Property Not Found | LuxeEstate',
        description: 'The requested property could not be found.',
      });
    });
  });

  describe('Page Component', () => {
    it('should render property details when property exists', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(mockProperty);
      (userActions.fetchFavorites as jest.Mock).mockResolvedValue([]);

      const Page = await PropertyDetailsPage({ params: Promise.resolve({ id: '1' }) });
      render(Page);

      expect(screen.getByText(mockProperty.title)).toBeInTheDocument();
      expect(screen.getByText(mockProperty.location)).toBeInTheDocument();
      expect(screen.getByText(/\$5,250,000/)).toBeInTheDocument();
      expect(screen.getByText(mockProperty.beds.toString())).toBeInTheDocument();
      expect(screen.getAllByText('Beds').length).toBeGreaterThan(0);
      expect(screen.getByText(mockProperty.baths.toString())).toBeInTheDocument();
      expect(screen.getAllByText('Baths').length).toBeGreaterThan(0);
      expect(screen.getByText('4,200 sqft')).toBeInTheDocument();
      expect(screen.getByText(mockProperty.description)).toBeInTheDocument();
      
      mockProperty.amenities.forEach(amenity => {
        expect(screen.getByText(amenity)).toBeInTheDocument();
      });
      
      expect(userActions.fetchPropertyById).toHaveBeenCalledWith('1');
    });

    it('should render "Property Not Found" when property does not exist', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(null);

      const Page = await PropertyDetailsPage({ params: Promise.resolve({ id: '999' }) });
      render(Page);

      expect(screen.getByText('Property Not Found')).toBeInTheDocument();
      expect(screen.getByText('The property you are looking for does not exist or has been removed.')).toBeInTheDocument();
    });
  });
});
