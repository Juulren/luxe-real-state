import { render, screen } from '@testing-library/react'
import { DashboardSidebar } from './dashboard-sidebar'
import { usePathname } from 'next/navigation'

// Mock next/navigation hooks
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}))

describe('DashboardSidebar', () => {
  beforeEach(() => {
    (usePathname as jest.Mock).mockReturnValue('/dashboard')
  })

  it('renders navigation links', () => {
    render(<DashboardSidebar />)
    expect(screen.getByText(/overview/i)).toBeInTheDocument()
    // Use role + name to avoid ambiguity
    expect(screen.getByRole('link', { name: /dashboard/i })).toBeInTheDocument()
    expect(screen.getByText(/my listings/i)).toBeInTheDocument()
    expect(screen.getByText(/favorites/i)).toBeInTheDocument()
    expect(screen.getByText(/inquiries/i)).toBeInTheDocument()
    expect(screen.getByText(/account/i)).toBeInTheDocument()
  })

  it('renders the LuxeEstate logo', () => {
    render(<DashboardSidebar />)
    // Use getByRole to find the logo link or find the span within the header
    const logo = screen.getByRole('link', { name: /LuxeEstate/i })
    expect(logo).toBeInTheDocument()
  })
})
