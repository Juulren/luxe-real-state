import { render, screen } from '@testing-library/react'
import DashboardPage from './page'

// Mock components that use useFilters or other hooks
jest.mock('@/components/summary-stats', () => ({
  SummaryStats: () => <div data-testid="summary-stats" />
}))
jest.mock('@/components/property-grid', () => ({
  PropertyGrid: () => <div data-testid="property-grid" />
}))
jest.mock('@/components/property-filters', () => ({
  PropertyFilters: () => <div data-testid="property-filters" />
}))
jest.mock('@/components/inquiry-list', () => ({
  InquiryList: () => <div data-testid="inquiry-list" />
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
  usePathname: jest.fn(),
  useSearchParams: jest.fn().mockReturnValue(new URLSearchParams()),
}))

describe('DashboardPage', () => {
  it('renders the dashboard heading', () => {
    render(<DashboardPage />)
    const heading = screen.getByRole('heading', { name: /management overview/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders summary stats and property grid', () => {
    render(<DashboardPage />)
    expect(screen.getByTestId('summary-stats')).toBeInTheDocument()
    expect(screen.getByTestId('property-grid')).toBeInTheDocument()
  })
})
