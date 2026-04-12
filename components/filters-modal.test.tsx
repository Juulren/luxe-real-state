import { render, screen, fireEvent } from '@testing-library/react';
import { FiltersModal } from './filters-modal';
import { useFilters } from '../hooks/use-filters';

// Mock the useFilters hook
jest.mock('../hooks/use-filters', () => ({
  useFilters: jest.fn(),
}));

// Mock Dialog component since base-ui context can be tricky
jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children }: any) => <div>{children}</div>,
  DialogContent: ({ children }: any) => <div data-testid="modal-content">{children}</div>,
  DialogTrigger: ({ render }: any) => <div data-testid="modal-trigger">{render}</div>,
  DialogHeader: ({ children }: any) => <div>{children}</div>,
  DialogTitle: ({ children }: any) => <div data-testid="modal-title">{children}</div>,
  DialogFooter: ({ children }: any) => <div>{children}</div>,
  DialogClose: ({ render }: any) => <div>{render}</div>,
}));

// Mock sub-components
jest.mock('./filters/location-filter', () => ({ LocationFilter: () => <div data-testid='location-filter' /> }));
jest.mock('./filters/price-range-filter', () => ({ PriceRangeFilter: () => <div data-testid='price-range-filter' /> }));
jest.mock('./filters/property-type-filter', () => ({ PropertyTypeFilter: () => <div data-testid='property-type-filter' /> }));
jest.mock('./filters/specs-filter', () => ({ SpecsFilter: () => <div data-testid='specs-filter' /> }));
jest.mock('@/components/ui/scroll-area', () => ({ ScrollArea: ({ children }: any) => <div>{children}</div> }));

describe('FiltersModal Component', () => {
  const mockClearFilters = jest.fn();
  const mockSetFilters = jest.fn();

  beforeEach(() => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: {},
      setFilters: mockSetFilters,
      clearFilters: mockClearFilters,
    });
  });

  it('should render the trigger button', () => {
    render(<FiltersModal />);
    // Find the trigger by its testid or role to avoid ambiguity
    expect(screen.getByTestId('modal-trigger')).toBeInTheDocument();
  });

  it('should display sub-filters', () => {
    render(<FiltersModal />);
    expect(screen.getByTestId('location-filter')).toBeInTheDocument();
    expect(screen.getByTestId('price-range-filter')).toBeInTheDocument();
  });

  it('should call clearFilters when Clear All is clicked', () => {
    render(<FiltersModal />);
    const clearButton = screen.getByText(/clear all/i);
    fireEvent.click(clearButton);
    expect(mockClearFilters).toHaveBeenCalled();
  });
});
