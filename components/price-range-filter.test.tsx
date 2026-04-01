import { render, screen, fireEvent } from '@testing-library/react';
import { PriceRangeFilter } from './price-range-filter';
import { useFilters } from '../hooks/use-filters';

jest.mock('../hooks/use-filters');

describe('PriceRangeFilter Component', () => {
  let mockSetFilters: jest.Mock;

  beforeEach(() => {
    mockSetFilters = jest.fn();
    (useFilters as jest.Mock).mockReturnValue({
      filters: { minPrice: undefined, maxPrice: undefined },
      setFilters: mockSetFilters,
    });
  });

  it('should render min and max inputs', () => {
    render(<PriceRangeFilter />);
    expect(screen.getByPlaceholderText(/min price/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/max price/i)).toBeInTheDocument();
  });

  it('should call setFilters when min price changes', () => {
    render(<PriceRangeFilter />);
    const minInput = screen.getByPlaceholderText(/min price/i);
    fireEvent.change(minInput, { target: { value: '100000' } });
    expect(mockSetFilters).toHaveBeenCalledWith({ minPrice: 100000 });
  });

  it('should call setFilters when max price changes', () => {
    render(<PriceRangeFilter />);
    const maxInput = screen.getByPlaceholderText(/max price/i);
    fireEvent.change(maxInput, { target: { value: '500000' } });
    expect(mockSetFilters).toHaveBeenCalledWith({ maxPrice: 500000 });
  });

  it('should clear value when input is empty', () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { minPrice: 100000 },
      setFilters: mockSetFilters,
    });
    render(<PriceRangeFilter />);
    const minInput = screen.getByPlaceholderText(/min price/i);
    fireEvent.change(minInput, { target: { value: '' } });
    expect(mockSetFilters).toHaveBeenCalledWith({ minPrice: undefined });
  });
});
