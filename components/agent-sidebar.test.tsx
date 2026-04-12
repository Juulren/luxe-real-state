import { render, screen } from '@testing-library/react'
import { AgentSidebar } from './agent-sidebar'
import { usePathname } from 'next/navigation'

// Mock usePathname
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}))

describe('AgentSidebar', () => {
  beforeEach(() => {
    (usePathname as jest.Mock).mockReturnValue('/agent/dashboard')
  })

  it('renders navigation links', () => {
    render(<AgentSidebar />)
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    // Use role or more specific matcher for "Listings" link to avoid ambiguity with support text
    expect(screen.getByRole('link', { name: /listings/i })).toBeInTheDocument()
    expect(screen.getByText(/tenants/i)).toBeInTheDocument()
    expect(screen.getByText(/finance/i)).toBeInTheDocument()
  })

  it('renders the LuxeEstate logo', () => {
    render(<AgentSidebar />)
    expect(screen.getByText(/LuxeEstate/i)).toBeInTheDocument()
  })
})
