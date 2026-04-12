import { render, screen } from '@testing-library/react';
import AddPropertyLayout from './layout';
import { useSocialAuth } from '@/hooks/use-social-auth';
import { usePathname, useSearchParams } from 'next/navigation';

// Mock dependencies
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useSearchParams: jest.fn(),
  useRouter: jest.fn().mockReturnValue({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
}));

jest.mock('@/components/agent-sidebar', () => ({
  AgentSidebar: ({ className }: any) => <div data-testid="agent-sidebar" className={className} />,
}));

jest.mock('@/components/dashboard-header', () => ({
  DashboardHeader: () => <div data-testid="dashboard-header" />,
}));

jest.mock('@/components/site-header', () => ({
  SiteHeader: () => <div data-testid="site-header" />,
}));

describe('AddPropertyLayout', () => {
  beforeEach(() => {
    (useSocialAuth as jest.Mock).mockReturnValue({ user: { id: '1' } });
    (usePathname as jest.Mock).mockReturnValue('/dashboard/properties/add');
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());
  });

  it('renders the sidebar and headers', () => {
    render(
      <AddPropertyLayout>
        <div data-testid="content">Child Content</div>
      </AddPropertyLayout>
    );

    expect(screen.getByTestId('agent-sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('dashboard-header')).toBeInTheDocument();
    expect(screen.getByTestId('site-header')).toBeInTheDocument();
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });
});
