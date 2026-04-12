import { render, screen, fireEvent } from '@testing-library/react';
import { SpecsFilter } from './specs-filter';
import { useFilters } from '../../hooks/use-filters';

jest.mock('../../hooks/use-filters');

describe('SpecsFilter Component', () => {
  let mockSetFilters: jest.Mock;

  beforeEach(() => {
    mockSetFilters = jest.fn();
    (useFilters as jest.Mock).mockReturnValue({
      filters: { beds: undefined, baths: undefined },
      setFilters: mockSetFilters,
    });
  });

  it('should render beds and baths selectors', () => {
    render(<SpecsFilter />);
    expect(screen.getByTestId('beds-trigger')).toBeInTheDocument();
    expect(screen.getByTestId('baths-trigger')).toBeInTheDocument();
  });

  it('should show the current specs from filters', () => {
    (useFilters as jest.Mock).mockReturnValue({
      filters: { beds: 3, baths: 2 },
      setFilters: mockSetFilters,
    });
    render(<SpecsFilter />);
    expect(screen.getByTestId('beds-trigger')).toHaveTextContent('3');
    expect(screen.getByTestId('baths-trigger')).toHaveTextContent('2');
  });
});
