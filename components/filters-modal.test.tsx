import { render, screen, fireEvent, act } from '@testing-library/react';
import { FiltersModal } from './filters-modal';
import { useFilters } from '../hooks/use-filters';

jest.mock('../hooks/use-filters');

describe('FiltersModal Component', () => {
  let mockClearFilters: jest.Mock;
  let mockSetFilters: jest.Mock;

  beforeEach(() => {
    mockClearFilters = jest.fn();
    mockSetFilters = jest.fn();

    (useFilters as jest.Mock).mockReturnValue({
      filters: {
        location: '',
        minPrice: undefined,
        maxPrice: undefined,
        beds: undefined,
        baths: undefined,
        propertyType: [],
      },
      setFilters: mockSetFilters,
      clearFilters: mockClearFilters,
    });
  });

  it('should render the trigger button', () => {
    render(<FiltersModal />);
    expect(screen.getByTestId('filters-trigger')).toBeInTheDocument();
  });

  it('should open the modal when clicking the trigger', async () => {
    render(<FiltersModal />);
    await act(async () => {
      fireEvent.click(screen.getByTestId('filters-trigger'));
    });
    expect(screen.getByRole('heading', { name: 'Filters' })).toBeInTheDocument();
    expect(screen.getByText('Location')).toBeInTheDocument();
  });

  it('should call clearFilters when clicking the clear button', async () => {
    render(<FiltersModal />);
    await act(async () => {
      fireEvent.click(screen.getByTestId('filters-trigger'));
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /clear all/i }));
    });
    expect(mockClearFilters).toHaveBeenCalled();
  });
});
