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
    expect(screen.getByText(/Dashboard/)).toBeInTheDocument()
    expect(screen.getByText(/My Listings/)).toBeInTheDocument()
    expect(screen.getByText(/Interests/)).toBeInTheDocument()
    expect(screen.getByText(/Performance/)).toBeInTheDocument()
  })

  it('renders the LuxeEstate logo', () => {
    render(<AgentSidebar />)
    expect(screen.getByText(/LuxeEstate/i)).toBeInTheDocument()
  })
})
