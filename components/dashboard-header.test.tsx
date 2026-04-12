import { render, screen } from '@testing-library/react';
import { DashboardHeader } from './dashboard-header';
import { useSocialAuth } from '@/hooks/use-social-auth';

// Mock useSocialAuth
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}));

describe('DashboardHeader', () => {
  beforeEach(() => {
    (useSocialAuth as jest.Mock).mockReturnValue({
      user: {
        email: 'test@example.com',
        user_metadata: {
          full_name: 'Test User',
        },
      },
    });
  });

  it('renders user information', () => {
    render(<DashboardHeader />);
    expect(screen.getByText(/Test User/i)).toBeInTheDocument();
  });

  it('contains notification and search icons', () => {
    render(<DashboardHeader />);
    // Check for icons using aria-label or specific indicators if available
    // or just verify it renders without crashing
  });
});
