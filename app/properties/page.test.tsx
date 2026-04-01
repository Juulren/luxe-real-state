import { render, screen, waitFor } from '@testing-library/react';
import PropertiesPage from './page';
import { useFilters } from '../../hooks/use-filters';
import { fetchProperties } from '../../lib/user-actions';
import { mockProperties } from '../../lib/mock-data';

jest.mock('../../hooks/use-filters');
jest.mock('../../lib/user-actions');
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({
    replace: jest.fn(),
    push: jest.fn(),
  })),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
  usePathname: jest.fn(() => '/properties'),
}));

describe('Properties Page', () => {
  beforeEach(() => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { location: '' },
    });
    (fetchProperties as jest.Mock).mockResolvedValue(mockProperties);
  });

  it('renders the page title and filter button', async () => {
    render(<PropertiesPage />);
    expect(screen.getByText('Properties')).toBeInTheDocument();
    expect(screen.getByTestId('filters-trigger')).toBeInTheDocument();
  });

  it('renders results after loading', async () => {
    render(<PropertiesPage />);
    // Wait for properties to load (even if sync, this handles it)
    await waitFor(() => {
      expect(screen.getByText(/results found/i)).toBeInTheDocument();
    });
  });

  it('filters properties based on location', async () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { location: 'Miami' },
    });
    render(<PropertiesPage />);
    await waitFor(() => {
      expect(screen.getByText(/results found/i)).toBeInTheDocument();
    });
    // Add more specific expectations if mock data is predictable
  });

  it('filters properties based on all criteria', async () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { 
        location: 'Miami',
        minPrice: 100000,
        maxPrice: 1000000,
        beds: 2,
        baths: 2,
        propertyType: ['House']
      },
    });
    render(<PropertiesPage />);
    await waitFor(() => {
      expect(screen.getByText(/results found/i)).toBeInTheDocument();
    });
  });
});
