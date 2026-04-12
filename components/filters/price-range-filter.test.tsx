import { render, screen, fireEvent } from '@testing-library/react';
import { PriceRangeFilter } from './price-range-filter';
import { useFilters } from '../../hooks/use-filters';

// Mock the useFilters hook
jest.mock('../../hooks/use-filters', () => ({
  useFilters: jest.fn(),
}));

describe('PriceRangeFilter Component', () => {
  const mockSetFilters = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useFilters as jest.Mock).mockReturnValue({
      filters: {},
      setFilters: mockSetFilters,
    });
  });

  it('should render min and max inputs', () => {
    render(<PriceRangeFilter />);
    expect(screen.getByPlaceholderText('Min')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Max')).toBeInTheDocument();
  });

  it('should call setFilters when min price changes', () => {
    render(<PriceRangeFilter />);
    const minInput = screen.getByPlaceholderText('Min');
    
    fireEvent.change(minInput, { target: { value: '100000' } });
    
    expect(mockSetFilters).toHaveBeenCalledWith({ minPrice: 100000 });
  });

  it('should call setFilters when max price changes', () => {
    render(<PriceRangeFilter />);
    const maxInput = screen.getByPlaceholderText('Max');
    
    fireEvent.change(maxInput, { target: { value: '500000' } });
    
    expect(mockSetFilters).toHaveBeenCalledWith({ maxPrice: 500000 });
  });

  it('should handle invalid input gracefully', () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { minPrice: 100000 },
      setFilters: mockSetFilters,
    });
    render(<PriceRangeFilter />);
    const minInput = screen.getByPlaceholderText('Min');
    
    fireEvent.change(minInput, { target: { value: '' } });
    
    expect(mockSetFilters).toHaveBeenCalledWith({ minPrice: undefined });
  });
});
