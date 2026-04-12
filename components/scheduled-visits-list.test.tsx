import { render, screen } from '@testing-library/react';
import { ScheduledVisitsList } from './scheduled-visits-list';
import { ScheduledVisit } from '@/lib/mock-data';

const mockVisits: ScheduledVisit[] = [
  {
    id: 'v1',
    propertyId: '1',
    propertyName: 'Modern Villa',
    propertyLocation: 'Los Angeles, CA',
    propertyImage: '/image1.jpg',
    visitDate: '2026-04-15T10:30:00Z',
    status: 'Upcoming',
  },
];

describe('ScheduledVisitsList', () => {
  it('renders a message when no visits are scheduled', () => {
    render(<ScheduledVisitsList visits={[]} />);
    expect(screen.getByText(/no scheduled visits/i)).toBeInTheDocument();
  });

  it('renders the visit list when visits are provided', () => {
    render(<ScheduledVisitsList visits={mockVisits} />);
    expect(screen.getByText('Modern Villa')).toBeInTheDocument();
    // Use partial match or just the month/year to avoid timezone issues in CI
    expect(screen.getByText(/Apr 15, 2026/i)).toBeInTheDocument();
  });
});
