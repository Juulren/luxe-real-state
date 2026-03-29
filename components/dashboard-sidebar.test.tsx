import { render, screen } from '@testing-library/react'
import { DashboardSidebar } from './dashboard-sidebar'

describe('DashboardSidebar', () => {
  it('renders navigation links', () => {
    render(<DashboardSidebar />)
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    expect(screen.getByText(/listings/i)).toBeInTheDocument()
    expect(screen.getByText(/favorites/i)).toBeInTheDocument()
    expect(screen.getByText(/inquiries/i)).toBeInTheDocument()
    expect(screen.getByText(/settings/i)).toBeInTheDocument()
  })

  it('renders the LuxeEstate logo', () => {
    render(<DashboardSidebar />)
    expect(screen.getByText(/LuxeEstate/i)).toBeInTheDocument()
  })
})
