import { render, screen } from '@testing-library/react';
import { AgentStats } from './agent-stats';

describe('AgentStats', () => {
  const mockStats = {
    total: 24,
    active: 18,
    pending: 4,
  };

  it('renders all stats cards with correct labels', () => {
    render(<AgentStats stats={mockStats} />);
    expect(screen.getByText(/total listings/i)).toBeInTheDocument();
    expect(screen.getByText(/active status/i)).toBeInTheDocument();
    expect(screen.getByText(/pending deals/i)).toBeInTheDocument();
  });

  it('displays the correct stat values', () => {
    render(<AgentStats stats={mockStats} />);
    expect(screen.getByText('24')).toBeInTheDocument();
    expect(screen.getByText('18')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });
});
