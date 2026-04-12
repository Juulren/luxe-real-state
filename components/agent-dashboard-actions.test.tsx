import { render, screen, fireEvent } from '@testing-library/react';
import { AgentDashboardActions } from './agent-dashboard-actions';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
  usePathname: jest.fn(() => '/agent/dashboard'),
}));

jest.mock('./filters-modal', () => ({
  FiltersModal: () => <div data-testid='mock-filters-modal'>Filters</div>
}));

describe('AgentDashboardActions', () => {
  it('renders Filters and Add buttons', () => {
    render(<AgentDashboardActions />);
    expect(screen.getByTestId('mock-filters-modal')).toBeInTheDocument();
    expect(screen.getByText(/Add New Property/i)).toBeInTheDocument();
  });

  it('navigates to add property page on click', () => {
    const push = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push });
    render(<AgentDashboardActions />);
    
    fireEvent.click(screen.getByText(/Add New Property/i));
    expect(push).toHaveBeenCalledWith('/dashboard/properties/add');
  });
});
