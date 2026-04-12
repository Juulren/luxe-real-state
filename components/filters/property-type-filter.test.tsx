import { render, screen, fireEvent } from '@testing-library/react';
import { PropertyTypeFilter } from './property-type-filter';
import { useFilters } from '../../hooks/use-filters';

jest.mock('../../hooks/use-filters');

describe('PropertyTypeFilter Component', () => {
  let mockSetFilters: jest.Mock;

  beforeEach(() => {
    mockSetFilters = jest.fn();
    (useFilters as jest.Mock).mockReturnValue({
      filters: { propertyType: [] },
      setFilters: mockSetFilters,
    });
  });

  it('should render property type checkboxes', () => {
    render(<PropertyTypeFilter />);
    expect(screen.getByTestId('type-checkbox-House')).toBeInTheDocument();
    expect(screen.getByTestId('type-checkbox-Apartment')).toBeInTheDocument();
  });

  it('should call setFilters when a checkbox is clicked', () => {
    render(<PropertyTypeFilter />);
    const houseCheckbox = screen.getByTestId('type-checkbox-House');
    fireEvent.click(houseCheckbox);
    expect(mockSetFilters).toHaveBeenCalledWith({ propertyType: ['House'] });
  });

  it('should remove property type when unclicked', () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { propertyType: ['House'] },
      setFilters: mockSetFilters,
    });
    render(<PropertyTypeFilter />);
    const houseCheckbox = screen.getByTestId('type-checkbox-House');
    fireEvent.click(houseCheckbox);
    expect(mockSetFilters).toHaveBeenCalledWith({ propertyType: [] });
  });
});
