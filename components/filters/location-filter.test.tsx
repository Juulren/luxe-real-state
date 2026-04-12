import { render, screen, fireEvent } from '@testing-library/react';
import { LocationFilter } from './location-filter';
import { useFilters } from '../../hooks/use-filters';

jest.mock('../../hooks/use-filters');

describe('LocationFilter Component', () => {
  let mockSetFilters: jest.Mock;

  beforeEach(() => {
    mockSetFilters = jest.fn();
    (useFilters as jest.Mock).mockReturnValue({
      filters: { location: '' },
      setFilters: mockSetFilters,
    });
  });

  it('should render the input', () => {
    render(<LocationFilter />);
    expect(screen.getByPlaceholderText(/city, neighborhood, or address/i)).toBeInTheDocument();
  });

  it('should show the current location from filters', () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { location: 'New York' },
      setFilters: mockSetFilters,
    });
    render(<LocationFilter />);
    expect(screen.getByPlaceholderText(/city, neighborhood, or address/i)).toHaveValue('New York');
  });

  it('should call setFilters on change', () => {
    render(<LocationFilter />);
    const input = screen.getByPlaceholderText(/city, neighborhood, or address/i);
    fireEvent.change(input, { target: { value: 'London' } });
    expect(mockSetFilters).toHaveBeenCalledWith({ location: 'London' });
  });
});
