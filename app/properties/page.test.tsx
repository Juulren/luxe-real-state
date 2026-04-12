import { render, screen, waitFor } from '@testing-library/react';
import PropertiesPage from './page';
import * as userActions from '@/lib/user-actions';
import { mockProperties } from '@/lib/mock-data';

// Mock dependencies
jest.mock('@/lib/user-actions');
jest.mock('@/hooks/use-filters', () => ({
  useFilters: () => ({
    filters: {},
    setFilters: jest.fn(),
    submitFilters: jest.fn(),
  }),
}));

// Mock components to simplify test
jest.mock('@/components/site-header', () => ({
  SiteHeader: () => <div data-testid="site-header" />,
}));

jest.mock('@/components/filters-modal', () => ({
  FiltersModal: () => <div data-testid="filters-modal">Filters</div>,
}));

describe('Properties Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (userActions.fetchProperties as jest.Mock).mockResolvedValue(mockProperties);
  });

  it('renders the page title and filter button', () => {
    render(<PropertiesPage />);
    expect(screen.getByText('Properties')).toBeInTheDocument();
    expect(screen.getByTestId('filters-modal')).toBeInTheDocument();
  });

  it('renders results after loading', async () => {
    render(<PropertiesPage />);
    // Wait for properties to load
    await waitFor(() => {
      expect(screen.getByText(/listings found/i)).toBeInTheDocument();
    });
  });
});
