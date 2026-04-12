import { render, screen } from '@testing-library/react'
import DashboardLayout from './layout'
import { useSocialAuth } from '@/hooks/use-social-auth'
import { usePathname, useSearchParams } from 'next/navigation'

// Mock dependencies
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}))

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useSearchParams: jest.fn().mockReturnValue(new URLSearchParams()),
  useRouter: jest.fn().mockReturnValue({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
}))

jest.mock('@/components/dashboard-sidebar', () => ({
  DashboardSidebar: ({ className }: any) => <div data-testid="dashboard-sidebar" className={className} />,
}))

jest.mock('@/components/dashboard-header', () => ({
  DashboardHeader: () => <div data-testid="dashboard-header" />,
}))

jest.mock('@/components/site-header', () => ({
  SiteHeader: () => <div data-testid="site-header" />,
}))

describe('DashboardLayout', () => {
  beforeEach(() => {
    (useSocialAuth as jest.Mock).mockReturnValue({ user: { id: '1' } });
    (usePathname as jest.Mock).mockReturnValue('/dashboard');
  })

  it('renders sidebar, header and children', () => {
    render(
      <DashboardLayout>
        <div data-testid="test-child">Child Content</div>
      </DashboardLayout>
    )

    expect(screen.getByTestId('dashboard-sidebar')).toBeInTheDocument()
    expect(screen.getByTestId('dashboard-header')).toBeInTheDocument()
    expect(screen.getByTestId('site-header')).toBeInTheDocument()
    expect(screen.getByTestId('test-child')).toBeInTheDocument()
  })
})
